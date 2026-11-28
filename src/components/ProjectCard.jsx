import { useState } from 'react'
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ChevronDown,
  Github,
  Globe2,
  Package,
  QrCode,
  Smartphone,
} from 'lucide-react'
import { statusLabels, typeLabels } from '../data/projects.js'

const icons = {
  phone: Smartphone,
  globe: Globe2,
  qr: QrCode,
  package: Package,
  book: BookOpen,
  chart: BarChart3,
}

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = icons[project.icon] || Globe2
  const logo = project.logo || (project.icon === 'logo' ? '/aas-ikon.jpg' : null)
  const hasUrl = Boolean(project.url)

  return (
    <article className="card" data-accent={project.accent || 'teal'}>
      <div className="card-head">
        <span className="card-icon" aria-hidden="true">
          {logo ? (
            <img src={logo} alt="" className="card-logo" />
          ) : (
            <Icon size={24} strokeWidth={1.8} />
          )}
        </span>
        <span className="card-type">{typeLabels[project.type] || project.type}</span>
        <span className="card-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="card-title">{project.title}</h3>
      <p className={`card-desc${expanded ? ' is-expanded' : ''}`}>{project.description}</p>

      <ul className="tags" aria-label="Etiketler">
        {(project.tags || []).map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>

      <div className="card-urls">
        {hasUrl ? (
          <a
            className="card-url"
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            title={project.url}
          >
            {project.url}
          </a>
        ) : (
          <span className="card-url card-url--empty">Link bekleniyor</span>
        )}
        {project.source && (
          <a
            className="card-url card-url--source"
            href={project.source}
            target="_blank"
            rel="noreferrer noopener"
            title={project.source}
          >
            {project.source}
          </a>
        )}
      </div>

      <div className="card-foot">
        <span className={`status status--${project.status || 'planlandı'}`}>
          <span className="status-dot" aria-hidden="true" />
          {statusLabels[project.status] || project.status}
        </span>
        <span className="updated">{project.updated}</span>
      </div>

      <div className="card-actions">
        {hasUrl ? (
          <a className="btn btn--primary" href={project.url} target="_blank" rel="noreferrer noopener">
            Aç
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : (
          <button className="btn btn--primary" type="button" disabled>
            Link bekleniyor
          </button>
        )}
        {project.source && (
          <a
            className="btn btn--icon"
            href={project.source}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${project.title} kaynak kodunu aç`}
            title="Kaynak kod"
          >
            <Github size={15} aria-hidden="true" />
          </a>
        )}
        <button
          className="btn btn--ghost"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          Detay
          <ChevronDown
            size={15}
            aria-hidden="true"
            className={expanded ? 'chevron is-open' : 'chevron'}
          />
        </button>
      </div>
    </article>
  )
}
