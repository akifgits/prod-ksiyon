import { ChevronDown, ExternalLink, Search, Telescope } from 'lucide-react'
import { researches } from '../data/researches.js'

export default function Research() {
  return (
    <section className="research-page" aria-labelledby="arastirma-baslik">
      <div className="converter-head">
        <h2 id="arastirma-baslik">Yapılan araştırmalar</h2>
        <p>
          Araştırdığım konuların özeti burada duruyor. Başlığa tıkla, ayrıntılar açılsın; kaynak
          bağlantılarını da aynı yerde görebilirsin.
        </p>
      </div>

      <div className="research-list">
        {[...researches].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0)).map((research) => (
          <details className="research-entry" key={research.id}>
            <summary className="research-entry-head">
              <span className="research-meta">
                <span className="research-category">{research.category}</span>
                <time dateTime={research.date}>{research.dateLabel}</time>
              </span>
              <span className="research-title-row">
                <span className="research-title">
                  <Telescope size={16} aria-hidden="true" /> {research.title}
                </span>
                <ChevronDown className="research-chevron" size={18} aria-hidden="true" />
              </span>
              {research.link && (
                <a
                  className="research-link"
                  href={research.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  title={research.link}
                  onClick={(event) => event.stopPropagation()}
                >
                  {research.link}
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              )}
              <span className="research-hint research-hint--closed">Ayrıntı için tıkla</span>
              <span className="research-hint research-hint--open">Ayrıntıları gizle</span>
            </summary>

            <div className="research-body">
              <p className="research-summary">{research.summary}</p>
              <p className="research-method">
                <Search size={14} aria-hidden="true" />
                <span>{research.method}</span>
              </p>

              {research.sections.map((section) => (
                <div className="research-section" key={section.id}>
                  <h4>{section.heading}</h4>
                  {section.text && <p className="research-section-text">{section.text}</p>}
                  {section.rows?.length > 0 && (
                    <ul className="research-rows">
                      {section.rows.map((row) => (
                        <li key={`${section.id}-${row.name}`}>
                          <strong>{row.name}</strong> — {row.info}
                          {row.url && (
                            <>
                              {' '}
                              <a href={row.url} target="_blank" rel="noreferrer noopener">
                                {row.label || 'Site'}
                                <ExternalLink size={11} aria-hidden="true" />
                              </a>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <p className="research-conclusion">{research.conclusion}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
