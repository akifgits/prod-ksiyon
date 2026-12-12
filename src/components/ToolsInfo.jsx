import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Clapperboard,
  FileText,
  Github,
  Instagram,
  Megaphone,
  Mic,
  Monitor,
  Newspaper,
  Shield,
  Sparkles,
  Video,
  Workflow,
} from 'lucide-react'
import { mcps } from '../data/mcps.js'
import { tools } from '../data/tools.js'

const icons = { sparkles: Sparkles, file: FileText, video: Video, megaphone: Megaphone, clapperboard: Clapperboard, mic: Mic, shield: Shield, newspaper: Newspaper, instagram: Instagram }
const mcpIcons = {
  book: BookOpen,
  monitor: Monitor,
  brain: Brain,
  workflow: Workflow,
  github: Github,
}

export default function ToolsInfo() {
  return (
    <section className="tools-page" aria-labelledby="araclar-baslik">
      <div className="converter-head">
        <h2 id="araclar-baslik">Kullandığım araçlar</h2>
        <p>
          Projelerimde işimi kolaylaştıran on araç: kodlama ajanı için ECC, doküman dönüştürme
          için anydoc, HTML’den video üretmek için HyperFrames, React ile programatik video için
          Remotion, online TTS + SRT için edge-tts, referans video analizi için rea-video, tam güvenlik denetimi için security-audit, son 30 gün araştırması için last30days, Instagram içeriği için Instagram Agent Skill ve pazarlama becerileri için Marketing Skills.
          Hepsi tüm projelerimde kullanılabilir durumda. Alt bölümde OpenCode’a eklediğim MCP sunucuları listeleniyor.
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

      <div className="mcp-section" aria-labelledby="mcp-baslik">
        <div className="mcp-head">
          <h3 id="mcp-baslik">MCP sunucuları</h3>
          <p>
            OpenCode global ayarında tanımlı sunucular. AAS dahil tüm projelerde çalışırlar;
            tanımlar <code>~/.config/opencode/opencode.json</code> dosyasındadır.
          </p>
        </div>

        <div className="mcp-grid">
          {mcps.map((mcp) => {
            const Icon = mcpIcons[mcp.icon] || Sparkles
            const pasif = mcp.status.startsWith('Pasif')
            return (
              <article className="mcp-card" data-accent={mcp.accent} key={mcp.id}>
                <div className="card-head">
                  <span className="card-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="card-type">{mcp.purpose}</span>
                </div>
                <h4 className="mcp-name">{mcp.name}</h4>
                <p className="mcp-note">{mcp.note}</p>
                <div className="card-foot">
                  <span className={`status ${pasif ? 'status--planlandı' : 'status--aktif'}`}>
                    <span className="status-dot" aria-hidden="true" />
                    {mcp.status}
                  </span>
                  <a href={mcp.url} target="_blank" rel="noreferrer noopener">
                    {mcp.tools}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
