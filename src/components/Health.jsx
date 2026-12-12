import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Activity, ExternalLink, RefreshCw } from 'lucide-react'
import { projects } from '../data/projects.js'
import { EXTERNAL_PING_URL, healthTargets } from '../data/health.js'

const INTERVALS = [
  { value: 0, label: 'Otomatik ping kapalı' },
  { value: 5, label: '5 dakikada bir' },
  { value: 10, label: '10 dakikada bir' },
  { value: 30, label: '30 dakikada bir' },
]

async function ping(url) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 8000)
  const started = performance.now()
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: controller.signal })
    return { ok: true, ms: Math.round(performance.now() - started) }
  } catch {
    return { ok: false, ms: Math.round(performance.now() - started) }
  } finally {
    window.clearTimeout(timer)
  }
}

function timeText(date) {
  return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
}

export default function Health() {
  const targets = useMemo(() => healthTargets(projects), [])
  const [results, setResults] = useState({})
  const [running, setRunning] = useState(false)
  const [minutes, setMinutes] = useState(10)
  const [externalResults, setExternalResults] = useState({})
  const [externalState, setExternalState] = useState(EXTERNAL_PING_URL ? 'bekliyor' : 'yok')
  const [externalAt, setExternalAt] = useState(null)
  const runningRef = useRef(false)
  const externalRunningRef = useRef(false)

  const checkAll = useCallback(async () => {
    if (runningRef.current) return
    runningRef.current = true
    setRunning(true)
    for (const target of targets) {
      setResults((prev) => ({ ...prev, [target.url]: { status: 'kontrol' } }))
      const result = await ping(target.url)
      setResults((prev) => ({
        ...prev,
        [target.url]: { status: result.ok ? 'ok' : 'hata', ms: result.ms, at: new Date() },
      }))
    }
    runningRef.current = false
    setRunning(false)
  }, [targets])

  const checkExternal = useCallback(async () => {
    if (!EXTERNAL_PING_URL || externalRunningRef.current) return
    externalRunningRef.current = true
    setExternalState('kontrol')
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch(EXTERNAL_PING_URL, {
        cache: 'no-store',
        signal: controller.signal,
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      const byUrl = {}
      for (const item of data.results || []) {
        byUrl[item.url] = item
      }
      setExternalResults(byUrl)
      setExternalAt(new Date())
      setExternalState('ok')
    } catch {
      setExternalState('hata')
      setExternalAt(new Date())
    } finally {
      window.clearTimeout(timer)
      externalRunningRef.current = false
    }
  }, [])

  useEffect(() => {
    checkAll()
  }, [checkAll])

  useEffect(() => {
    if (EXTERNAL_PING_URL) checkExternal()
  }, [checkExternal])

  useEffect(() => {
    if (!minutes) return undefined
    const id = window.setInterval(() => {
      checkAll()
    }, minutes * 60000)
    return () => window.clearInterval(id)
  }, [minutes, checkAll])

  return (
    <section className="research-page" aria-labelledby="saglik-baslik">
      <div className="converter-head">
        <h2 id="saglik-baslik">Sağlık</h2>
        <p>
          Yayın adreslerinin erişim durumu. Adresler proje listesinden otomatik gelir; yeni proje
          eklenince buraya kendiliğinden düşer. Kontrol, sahte tıklama değil hafif bir erişim
          isteğidir; panel açıkken seçilen aralıkla tekrarlanır ve ücretsiz servisleri uyanık tutmaya
          yardımcı olur. Statik sayfalar (Pages, GitHub Pages, liveblog365) zaten uyumaz; orada ping
          erişim denetimidir.
        </p>
      </div>

      <div className="card">
        <div className="health-controls">
          <button
            className="btn btn--primary"
            type="button"
            onClick={checkAll}
            disabled={running}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {running ? 'Kontrol ediliyor…' : 'Şimdi kontrol et'}
          </button>
          <label className="health-interval">
            <span>Otomatik ping</span>
            <select
              value={minutes}
              onChange={(event) => setMinutes(Number(event.target.value))}
              aria-label="Otomatik ping aralığı"
            >
              {INTERVALS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <span className="health-count">
            <Activity size={14} aria-hidden="true" /> {targets.length} adres izleniyor
          </span>
        </div>

        <div className="health-list">
          {targets.map((target) => {
            const result = results[target.url]
            const statusText =
              !result || result.status === 'kontrol'
                ? 'Kontrol ediliyor…'
                : result.status === 'ok'
                  ? `Ulaşılıyor · ${result.ms} ms · ${timeText(result.at)}`
                  : `Erişilemiyor · ${timeText(result.at)}`
            return (
              <div className="health-row" key={target.url}>
                <div>
                  <strong>{target.label}</strong>{' '}
                  <a href={target.url} target="_blank" rel="noreferrer noopener">
                    {target.url}
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                </div>
                <span
                  className={`health-status${result?.status === 'ok' ? ' ok' : result?.status === 'hata' ? ' bad' : ''}`}
                  role="status"
                >
                  {statusText}
                </span>
              </div>
            )
          })}
        </div>

        <p className="notice" role="status" style={{ marginTop: 14 }}>
          Not: Panel kapalıyken otomatik ping yapılmaz. Bilgisayar kapalıyken de devam etmesi
          için kurulum adımları repodaki SAGLIK-KURULUM.md dosyasındadır (Cloudflare Worker ya
          da ücretsiz uptime servisi); hesap ve yayın adımı sende olur.
        </p>
      </div>

      <div className="card" style={{ marginTop: 16 }} aria-labelledby="dis-ping-baslik">
        <h3 id="dis-ping-baslik" style={{ marginBottom: 8 }}>
          Dış Ping Sonucu
        </h3>
        {!EXTERNAL_PING_URL ? (
          <p className="health-status bad" role="status">
            Kurulum bekleniyor — Worker adresi sağlık verisinde tanımlı değil. Adımları:
            SAGLIK-KURULUM.md; yayınlanan Worker adresini src/data/health.js içindeki
            EXTERNAL_PING_URL satırına yaz.
          </p>
        ) : (
          <>
            <div className="health-controls">
              <button
                className="btn btn--primary"
                type="button"
                onClick={checkExternal}
                disabled={externalState === 'kontrol'}
              >
                <RefreshCw size={15} aria-hidden="true" />
                {externalState === 'kontrol' ? 'Dış ping kontrol ediliyor…' : 'Dış pingi şimdi kontrol et'}
              </button>
              <span
                className={`health-status${
                  externalState === 'ok' &&
                  targets.every((target) => externalResults[target.url]?.ok)
                    ? ' ok'
                    : externalState === 'hata' ||
                        (externalState === 'ok' &&
                          targets.some((target) => !externalResults[target.url]?.ok))
                      ? ' bad'
                      : ''
                }`}
                role="status"
              >
                {externalState === 'kontrol'
                  ? 'Kontrol ediliyor…'
                  : externalState === 'hata'
                    ? 'Dış ping cevabı alınamadı'
                    : Object.keys(externalResults).length === 0
                      ? 'Henüz kontrol edilmedi'
                      : targets.every((target) => externalResults[target.url]?.ok)
                        ? `Aktif${externalAt ? ` · ${timeText(externalAt)}` : ''}`
                        : `Sorun var${externalAt ? ` · ${timeText(externalAt)}` : ''}`}
              </span>
            </div>
            <div className="health-list">
              {targets.map((target) => {
                const item = externalResults[target.url]
                return (
                  <div className="health-row" key={target.url}>
                    <div>
                      <strong>{target.label}</strong>{' '}
                      <a href={target.url} target="_blank" rel="noreferrer noopener">
                        {target.url}
                        <ExternalLink size={11} aria-hidden="true" />
                      </a>
                    </div>
                    <span
                      className={`health-status${item?.ok ? ' ok' : item ? ' bad' : ''}`}
                      role="status"
                    >
                      {!item
                        ? externalState === 'kontrol'
                          ? 'Kontrol ediliyor…'
                          : 'Bekleniyor'
                        : item.ok
                          ? `Aktif · ${item.status ?? ''} · ${item.ms} ms`
                          : `Pasif${item.status ? ` · ${item.status}` : ''}`}
                    </span>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
