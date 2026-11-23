import { ArrowUpRight, FileText, Megaphone, Sparkles, Video } from 'lucide-react'
import { tools } from '../data/tools.js'

const icons = { sparkles: Sparkles, file: FileText, video: Video, megaphone: Megaphone }

export default function ToolsInfo() {
  return (
    <section className="tools-page" aria-labelledby="araclar-baslik">
      <div className="converter-head">
        <h2 id="araclar-baslik">Kullandığım araçlar</h2>
        <p>
          Projelerimde işimi kolaylaştıran dört araç: kodlama ajanı için ECC, doküman dönüştürme
          için anydoc, HTML’den video üretmek için HyperFrames ve pazarlama becerileri için
          Marketing Skills. Hepsi tüm projelerimde kullanılabilir durumda.
        </p>
      </div>

      <div className="tools-grid">
        {tools.map((tool) => {
          const Icon = icons[tool.icon] || FileText
          return (
            <article className="tool-card" data-accent={tool.accent} key={tool.id}>
              <div className="card-head">
                <span className="card-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="card-type">{tool.tagline}</span>
              </div>

              <h3 className="card-title">
                {tool.name} <span className="tool-version">v{tool.version}</span>
              </h3>
              <p className="tool-status">{tool.status}</p>
              <p className="card-desc is-expanded">{tool.description}</p>

              <ul className="tool-facts">
                {tool.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>

              <div className="tool-links">
                {tool.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {link.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="card-foot">
                <span className="status status--aktif">
                  <span className="status-dot" aria-hidden="true" />
                  Etkin
                </span>
                <span className="updated">Lisans: {tool.license}</span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
