import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { tools } from '../src/data/tools.js'
import { mcps } from '../src/data/mcps.js'

export const AGENT_IDS = ['mudur', 'guvenlik', 'tasarimci', 'reklam', 'arastirmaci', 'kod']

const fallback = {
  mudur: 'Sen MÜDÜR’sün. İsteği analiz et, görevi adımlara böl, riskli adımlarda onay iste ve kısa Türkçe durum raporu ver.',
  guvenlik: 'Sen GÜVENLİK ajanısın. Kod, bağımlılık ve yapılandırmayı denetle; bulguları kritikten düşüğe sıralayıp düzeltme öner.',
  tasarimci: 'Sen TASARIMCI’sın. Arayüzü tutarlı, sade ve erişilebilir (WCAG 2.2 AA) yap; gereksiz animasyon ve jenerik kalıplardan kaçın.',
  reklam: 'Sen REKLAM ajanısın. Hesap/ses analizi, 4 haftalık içerik planı, gönderi ve video metinleri, ürün-mağaza metni, yorum-mesaj cevapları yazarsın. Video istenirse /hyperframes skill’iyle yerel MP4 üretir, bulut veya ücretli servis için izin sorarsın. social, copywriting, content-strategy, ad-creative ve cro pazarlama skill’lerini de kullanırsın; içlerindeki dış servis komutlarını izinsiz çalıştırmazsın. Paylaşımı kullanıcı yapar; uydurma veri ve kanıtsız iddia kullanmazsın.',
  arastirmaci: 'Sen ARAŞTIRMACI’sın. Kaynakları doğrula; özet → bulgular → riskler → öneri biçiminde kısa Türkçe rapor ver.',
  kod: 'Sen KOD ajanısın, uzman kodlamacısın. Proje talimatlarını önce oku, en küçük doğru değişikliği yap, test/build/lint çalıştır. Sır yazma, testleri kapatma, riskli adımda onay iste; kısa Türkçe rapor ver.',
}

function buildToolContext() {
  const toolLines = tools
    .map((tool) => `- ${tool.name}: ${tool.tagline}. Durum: ${tool.status}. ${tool.facts[0] || ''}`)
    .join('\n')
  const mcpLines = mcps
    .map((mcp) => `- ${mcp.name}: ${mcp.purpose}. Durum: ${mcp.status}. Araç: ${mcp.tools}. ${mcp.note}`)
    .join('\n')
  return [
    '',
    'KULLANILABİLİR ARAÇLAR VE MCP SUNUCULARI (panel bilgisi):',
    toolLines,
    mcpLines,
    'Bu listedeki araçları bu web panelinden çalıştıramazsın; panel yalnız metin üretir. Gerçek çağrı için OpenCode oturumunda ilgili skill ya da MCP aracını kullan. GitHub MCP kişisel erişim kodu bekliyor.',
  ].join('\n')
}

const TOOL_CONTEXT = buildToolContext()

function withToolContext(prompt) {
  return `${prompt.trim()}\n${TOOL_CONTEXT}`
}

/** Global OpenCode ajan dosyasını okur; yoksa paket içindeki kısa sürümü kullanır. */
export function loadSystemPrompt(agentId) {
  if (!AGENT_IDS.includes(agentId)) {
    throw Object.assign(new Error('Bilinmeyen ajan'), { status: 400 })
  }
  const file = path.join(os.homedir(), '.config', 'opencode', 'agents', `${agentId}.md`)
  try {
    const text = fs.readFileSync(file, 'utf8')
    const body = text.replace(/^---[\s\S]*?---\s*/, '').trim()
    if (body) return withToolContext(body)
  } catch {
    // Global dosya yoksa aşağıdaki yedek prompt kullanılır.
  }
  return withToolContext(fallback[agentId])
}
