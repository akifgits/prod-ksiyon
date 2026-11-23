import { ChevronDown, ExternalLink, FileText, Film } from 'lucide-react'
import { outputs } from '../data/outputs.js'

export default function Outputs() {
  return (
    <section className="research-page" aria-labelledby="ciktilar-baslik">
      <div className="converter-head">
        <h2 id="ciktilar-baslik">Çıktılar</h2>
        <p>
          Üretilen dosyaların listesi. Başlığa tıkla; tarih, tür, açıklama ve dosya yolu aynı yerde
          açılsın.
        </p>
      </div>

      <div className="output-list">
        {outputs.map((output) => {
          const Icon = output.category === 'HyperFrames' ? Film : FileText
          const isLink = output.path.startsWith('http')
          return (
            <details className="research-entry output-entry" key={output.id}>
              <summary className="research-entry-head">
                <span className="research-meta">
                  <span className="research-category">{output.category}</span>
                  <time dateTime={output.date}>{output.dateLabel}</time>
                  <span className="output-size">{output.size}</span>
                </span>
                <span className="research-title-row">
                  <span className="research-title">
                    <Icon size={16} aria-hidden="true" /> {output.title}
                  </span>
                  <ChevronDown className="research-chevron" size={18} aria-hidden="true" />
                </span>
                <span className="research-hint research-hint--closed">Ayrıntı için tıkla</span>
                <span className="research-hint research-hint--open">Ayrıntıları gizle</span>
              </summary>

              <div className="research-body">
                <p className="research-summary">{output.detail}</p>
                {isLink ? (
                  <a
                    className="output-path output-path--link"
                    href={output.path}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {output.path}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <code className="output-path">{output.path}</code>
                )}
                {output.htmlPath && <code className="output-path">{output.htmlPath}</code>}
                {output.htmlUrl && (
                  <a
                    className="output-html-link"
                    href={output.htmlUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    HTML görünümü aç
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}
