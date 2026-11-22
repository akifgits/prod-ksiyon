import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, FileText, Loader2, UploadCloud } from 'lucide-react'
import { describeConvertError, validateFile } from '../lib/convertErrors.js'
import wasmUrl from '@firecrawl/anydoc-wasm/anydoc_wasm_bg.wasm?url'

let wasmPromise = null

function loadWasm() {
  if (!wasmPromise) {
    // init() ham wasm exports'unu döndürür; biz sarmalanmış API için
    // modül namespace'ini tutmalıyız.
    wasmPromise = import('@firecrawl/anydoc-wasm').then(async (module) => {
      await module.default({ module_or_path: wasmUrl })
      return module
    })
  }
  return wasmPromise
}

const accepted =
  '.doc,.docx,.docm,.odt,.rtf,.epub,.pdf,.ppt,.pps,.pot,.pptx,.pptm,.ppsx,.ppsm,.odp,.xls,.xlsx,.xlsm,.xlsb,.ods,.csv'

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export default function Converter() {
  const inputRef = useRef(null)
  const [engine, setEngine] = useState('loading')
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [result, setResult] = useState('')
  const [meta, setMeta] = useState(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let active = true
    loadWasm()
      .then(() => {
        if (active) setEngine('ready')
      })
      .catch((failure) => {
        if (active) {
          setEngine('error')
          setError(`Dönüştürücü yüklenemedi: ${failure.message || failure}`)
        }
      })
    return () => {
      active = false
    }
  }, [])

  async function handleFile(file) {
    const problem = validateFile(file)
    if (problem) {
      setError(problem)
      setResult('')
      setMeta(null)
      return
    }

    setBusy(true)
    setError('')
    setResult('')
    setMeta(null)
    setCopied(false)

    try {
      const module = await loadWasm()
      const bytes = new Uint8Array(await file.arrayBuffer())
      const detected = module.formatFromBytes(bytes)
      const format =
        detected || (file.name.toLowerCase().endsWith('.csv') ? 'csv' : null)
      const started = performance.now()
      const markdown = module.toMarkdownBytes(bytes, format)
      const elapsed = Math.round(performance.now() - started)

      setResult(markdown)
      setMeta({
        name: file.name,
        size: file.size,
        format: format || 'otomatik',
        ms: elapsed,
        chars: markdown.length,
      })
    } catch (failure) {
      setError(describeConvertError(failure))
    } finally {
      setBusy(false)
    }
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setError('Panoya kopyalanamadı. Metni seçip elle kopyalayabilirsiniz.')
    }
  }

  function downloadResult() {
    const blob = new Blob([result], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${(meta?.name || 'dokuman').replace(/\.[^.]+$/, '')}.md`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="converter" aria-labelledby="donustur-baslik">
      <div className="converter-head">
        <h2 id="donustur-baslik">Doküman → Markdown</h2>
        <p>
          Word, PDF, Excel, PowerPoint ve benzeri dosyaları temiz Markdown'a çevirin. anydoc
          WebAssembly ile çalışır.
        </p>
        <span className="privacy-note">
          <span className="privacy-dot" aria-hidden="true" />
          Dosyanız yalnızca bu tarayıcıda işlenir — hiçbir yere gönderilmez.
        </span>
      </div>

      <div className="converter-info">
        <p className="converter-info-title">Bu kutuda ne yapabilirsiniz?</p>
        <ul>
          <li>Dosyayı sürükleyip bırakın veya seçmek için tıklayın.</li>
          <li>
            Formatlar: doc, docx, odt, rtf, epub, pdf, ppt, pptx, xls, xlsx, ods, csv — en fazla 20
            MB.
          </li>
          <li>Çıktı ham Markdown olarak gösterilir; Kopyala veya .md indir butonlarını kullanın.</li>
          <li>Dosya adı, boyut, algılanan format, süre ve karakter sayısı gösterilir.</li>
          <li>
            Taranmış PDF, şifreli dosya ve desteklenmeyen formatlarda anlamlı hata mesajı verilir.
          </li>
          <li>Dosyanız yalnızca bu tarayıcıda işlenir; hiçbir yere gönderilmez.</li>
        </ul>
      </div>

      {engine === 'loading' ? (
        <p className="engine-note" role="status">
          <Loader2 size={16} aria-hidden="true" /> Dönüştürücü hazırlanıyor (ilk açılışta ~6 MB WASM
          yüklenir)…
        </p>
      ) : engine === 'error' ? (
        <p className="notice" role="alert">
          {error}
        </p>
      ) : (
        <>
          <div
            className={`dropzone${dragging ? ' is-dragging' : ''}`}
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              handleFile(event.dataTransfer.files?.[0])
            }}
          >
            <input
              ref={inputRef}
              id="dosya-sec"
              className="sr-only"
              type="file"
              accept={accepted}
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
            <label htmlFor="dosya-sec" className="dropzone-label">
              <UploadCloud size={26} strokeWidth={1.6} aria-hidden="true" />
              <span>Dosyayı buraya sürükleyin veya seçmek için tıklayın</span>
              <small>doc · docx · odt · rtf · epub · pdf · ppt · pptx · xls · xlsx · ods · csv · en fazla 20 MB</small>
            </label>
          </div>

          {busy && (
            <p className="engine-note" role="status">
              <Loader2 size={16} aria-hidden="true" /> Dönüştürülüyor…
            </p>
          )}

          {error && (
            <p className="notice" role="alert">
              {error}
            </p>
          )}

          {result && meta && (
            <div className="result-panel">
              <div className="result-head">
                <FileText size={16} aria-hidden="true" />
                <span className="result-name">{meta.name}</span>
                <span className="result-meta">
                  {formatBytes(meta.size)} · {meta.format} · {meta.ms} ms · {meta.chars} karakter
                </span>
              </div>

              <pre className="result-code">{result}</pre>

              <div className="result-actions">
                <button className="btn btn--primary" type="button" onClick={copyResult}>
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copied ? 'Kopyalandı' : 'Kopyala'}
                </button>
                <button className="btn" type="button" onClick={downloadResult}>
                  <Download size={15} aria-hidden="true" />
                  .md indir
                </button>
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={() => inputRef.current?.click()}
                >
                  Başka dosya
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}
