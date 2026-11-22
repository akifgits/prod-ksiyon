import test from 'node:test'
import assert from 'node:assert/strict'
import { runAgent } from '../server/agent-handler.js'

test('ajan çağrısı sistem promptunu ve görevi modele gönderir', async (t) => {
  process.env.AGENT_API_KEY = 'test-key'
  process.env.AGENT_API_URL = 'https://example.test/v1'
  process.env.AGENT_MODEL = 'test-model'

  const original = globalThis.fetch
  let captured
  globalThis.fetch = async (url, options) => {
    captured = { url, options }
    return {
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { content: 'TEST cevabı' } }] }),
    }
  }
  t.after(() => {
    globalThis.fetch = original
    delete process.env.AGENT_API_KEY
    delete process.env.AGENT_API_URL
    delete process.env.AGENT_MODEL
  })

  const reply = await runAgent('mudur', 'Merhaba')
  assert.equal(reply, 'TEST cevabı')
  assert.match(captured.url, /chat\/completions/)
  const body = JSON.parse(captured.options.body)
  assert.equal(body.model, 'test-model')
  assert.match(body.messages[0].content, /MÜDÜR/)
  assert.equal(body.messages[1].content, 'Merhaba')
})

test('API anahtarı yoksa 503 döner', async () => {
  delete process.env.AGENT_API_KEY
  await assert.rejects(() => runAgent('mudur', 'Merhaba'), /AGENT_API_KEY/)
})

test('bilinmeyen ajan reddedilir', async () => {
  await assert.rejects(() => runAgent('bilinmeyen', 'Merhaba'), /Bilinmeyen ajan/)
})
