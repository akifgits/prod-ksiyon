// Sağlık sekmesinin adres listesi.
// Kural: projeler listesinde url alanı dolu olan her proje otomatik buraya düşer.
// Projelerden bağımsız adresler extraHealthUrls altına eklenir.
// Cloudflare Worker yayınlanınca adresi buraya yaz (ör. https://aas-saglik-pingi.xxxx.workers.dev).
// Boşken panel dış pingi "kurulum bekleniyor" diye kırmızı gösterir.
export const EXTERNAL_PING_URL = 'https://aas-saglik-pingi.catikurban.workers.dev'

export const extraHealthUrls = [
  { label: 'C Kurban (liveblog365)', url: 'https://ckurban.liveblog365.com/' },
]

export function healthTargets(projects) {
  const seen = new Set()
  const targets = []
  for (const project of projects ?? []) {
    const url = (project.url || '').trim()
    if (!url || seen.has(url)) continue
    seen.add(url)
    targets.push({ label: project.title || url, url })
  }
  for (const extra of extraHealthUrls) {
    const url = (extra.url || '').trim()
    if (!url || seen.has(url)) continue
    seen.add(url)
    targets.push({ label: extra.label || url, url })
  }
  return targets
}
