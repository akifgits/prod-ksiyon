import fs from 'node:fs'
import path from 'node:path'
import { AGENT_IDS, loadSystemPrompt } from './agent-prompts.js'

// .env dosyasını sunucu tarafında yükler (tarayıcıya asla gönderilmez).
try {
  for (const line of fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf8').split('\n')) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (!match || line.trim().startsWith('#')) continue
    const value = match[2].replace(/^["']|["']$/g, '')
    if (!process.env[match[1]]) process.env[match[1]] = value
  }
} catch {
  // .env yoksa ortam değişkenleri kullanılır.
}

const MAX_TASK_CHARS = 4000

function config() {
  return {
    provider: (process.env.AGENT_PROVIDER || 'openai-compatible').toLowerCase(),
    apiKey: process.env.AGENT_API_KEY,
    model: process.env.AGENT_MODEL || 'gpt-4o-mini',
    base: (process.env.AGENT_API_URL || 'https://api.openai.com/v1').replace(/\/$/, ''),
  }
}

export function isConfigured() {
  return Boolean(config().apiKey)
}

function fail(status, message) {
  return Object.assign(new Error(message), { status })
}

function extractText(payload, provider) {
  if (provider === 'anthropic') {
    return (payload?.content || []).map((block) => block?.text || '').join('').trim()
  }
  return String(payload?.choices?.[0]?.message?.content || '').trim()
}

export async function runAgent(agentId, task) {
  if (!AGENT_IDS.includes(agentId)) throw fail(400, 'Bilinmeyen ajan')
  const cleanTask = String(task || '').trim()
  if (!cleanTask) throw fail(400, 'Görev boş olamaz')
  if (cleanTask.length > MAX_TASK_CHARS) throw fail(413, `Görev ${MAX_TASK_CHARS} karakterden uzun olamaz`)

  const cfg = config()
  if (!cfg.apiKey) throw fail(503, 'AGENT_API_KEY tanımlı değil. Sunucu .env dosyasına ekleyin.')

  const system = loadSystemPrompt(agentId)
  let response
  try {
    if (cfg.provider === 'anthropic') {
      response = await fetch(`${cfg.base}/messages`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': cfg.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: cfg.model,
          max_tokens: 1600,
          system,
          messages: [{ role: 'user', content: cleanTask }],
        }),
        signal: AbortSignal.timeout(60000),
      })
    } else {
      response = await fetch(`${cfg.base}/chat/completions`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${cfg.apiKey}`,
        },
        body: JSON.stringify({
          model: cfg.model,
          temperature: 0.3,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: cleanTask },
          ],
        }),
        signal: AbortSignal.timeout(60000),
      })
    }
  } catch (error) {
    throw fail(502, `Model API'sine erişilemedi: ${error.message}`)
  }

  let payload
  try {
    payload = await response.json()
  } catch {
    throw fail(502, `Model API'si geçersiz yanıt döndü (HTTP ${response.status})`)
  }
  if (!response.ok) {
    throw fail(502, payload?.error?.message || `Model API'si HTTP ${response.status} döndü`)
  }

  const text = extractText(payload, cfg.provider)
  if (!text) throw fail(502, 'Model boş yanıt döndü')
  return text
}

async function readBody(req) {
  let raw = ''
  for await (const chunk of req) raw += chunk
  if (!raw) return {}
  try {
    return JSON.parse(raw)
  } catch {
    throw fail(400, 'Geçersiz JSON')
  }
}

function send(res, status, data) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(data))
}

/** Vite middleware ve production sunucusu için ortak API yönlendirici. */
export async function handleApi(req, res) {
  const url = (req.url || '').split('?')[0]

  if (url === '/api/agent/status') {
    send(res, 200, { configured: isConfigured() })
    return true
  }

  if (url === '/api/agent') {
    if (req.method !== 'POST') {
      send(res, 405, { error: 'POST gerekli' })
      return true
    }
    try {
      const body = await readBody(req)
      const reply = await runAgent(body.agentId, body.task)
      send(res, 200, { reply })
    } catch (error) {
      send(res, error.status || 500, {
        error: error.message,
        configured: isConfigured(),
      })
    }
    return true
  }

  return false
}
