// AAS Saglik pingi — Cloudflare Worker
// Amac: Izlenen adreslere hafif erisim istegini zamanlayiciyla gondermek.
// Bilgisayar kapaliyken de calisir. Sayfa gezintisi yapmaz; icerik okumaz.
// Kurulum: SAGLIK-KURULUM.md dosyasina bak.

const URLS = [
  'https://aas.liveblog365.com/',
  'https://tesbih.liveblog365.com/',
  'https://ckurban.liveblog365.com/',
  'https://kurban-alpha.vercel.app/',
  'https://bilgi-kasa.ai.studio/',
]

async function check(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  const started = Date.now()
  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'AAS-Saglik/1.0' },
    })
    return { url, ok: response.status < 500, status: response.status, ms: Date.now() - started }
  } catch (error) {
    return { url, ok: false, error: String(error).slice(0, 80), ms: Date.now() - started }
  } finally {
    clearTimeout(timer)
  }
}

export default {
  // Zamanlayici: Cloudflare panelinde Cron Trigger ile calisir (or. her 10 dakikada bir).
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      (async () => {
        for (const url of URLS) {
          const result = await check(url)
          console.log(JSON.stringify(result))
        }
      })(),
    )
  },

  // Elle bakmak icin: Worker adresini ac, tum adreslerin son durumunu JSON gosterir.
  async fetch() {
    const results = []
    for (const url of URLS) {
      results.push(await check(url))
    }
    return Response.json(
      { checkedAt: new Date().toISOString(), results },
      { headers: { 'access-control-allow-origin': '*' } },
    )
  },
}
