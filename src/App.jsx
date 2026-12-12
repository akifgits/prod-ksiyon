import { useEffect, useMemo, useState } from 'react'
import { Moon, Search, Sun } from 'lucide-react'
import ProjectCard from './components/ProjectCard.jsx'
import Converter from './components/Converter.jsx'
import ToolsInfo from './components/ToolsInfo.jsx'
import AgentOffice from './components/AgentOffice.jsx'
import MyAgents from './components/MyAgents.jsx'
import SkillsBoard from './components/SkillsBoard.jsx'
import Health from './components/Health.jsx'
import Research from './components/Research.jsx'
import Todos from './components/Todos.jsx'
import Outputs from './components/Outputs.jsx'
import { typeLabels } from './data/projects.js'
import { loadProjects } from './lib/supabase.js'
import { filterProjects } from './lib/filterProjects.js'

const filters = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'mobil', label: 'Mobil' },
  { id: 'web', label: 'Web' },
  { id: 'arac', label: 'Araç' },
]

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('aas-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Depolama kapalıysa varsayılan tema kullanılır.
  }
  return 'light'
}

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [warning, setWarning] = useState(null)
  const [filter, setFilter] = useState('tumu')
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)
  const [view, setView] = useState('projeler')

  useEffect(() => {
    let active = true
    loadProjects().then((result) => {
      if (!active) return
      setItems(result.items)
      setWarning(result.warning)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('aas-theme', theme)
    } catch {
      // Depolama kapalıysa tema sadece bu oturum için geçerli olur.
    }
  }, [theme])

  const visible = useMemo(
    () => filterProjects(items, filter, query),
    [items, filter, query],
  )

  const stats = useMemo(() => {
    const active = items.filter((item) => item.status === 'aktif').length
    const types = new Set(items.map((item) => item.type)).size
    return [
      { label: 'Proje', value: items.length },
      { label: 'Aktif', value: active },
      { label: 'Kategori', value: types },
    ]
  }, [items])

  return (
    <>
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>

      <div className="shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark">
              <img src="/aas-ikon.jpg" alt="" className="brand-logo" />
            </span>
            <div>
              <p className="brand-name">AI PRODUCTION STUDIO</p>
              <p className="brand-sub">Prodüksiyon Kontrol Merkezi</p>
            </div>
          </div>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((value) => (value === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            <span>{theme === 'light' ? 'Koyu' : 'Açık'}</span>
          </button>
        </header>

        <section className="intro" aria-labelledby="intro-baslik">
          <p className="eyebrow">ÇALIŞMA ALANI / 01</p>
          <h1 id="intro-baslik">
            Prodüksiyon planları, <span>tek ekranda.</span>
          </h1>
          <p className="intro-text">
            Mobil uygulamalarım, web sayfalarım ve küçük araçlarım. Birini seçip doğrudan açabilir,
            durumunu ve güncelliğini buradan takip edebilirsin.
          </p>
        </section>

        <nav className="view-tabs" role="tablist" aria-label="Bölümler">
          <button
            className={`view-tab${view === 'projeler' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'projeler'}
            onClick={() => setView('projeler')}
          >
            Projeler
          </button>
          <button
            className={`view-tab${view === 'donustur' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'donustur'}
            onClick={() => setView('donustur')}
          >
            Dönüştür
          </button>
          <button
            className={`view-tab${view === 'araclar' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'araclar'}
            onClick={() => setView('araclar')}
          >
            Araçlarım
          </button>
          <button
            className={`view-tab${view === 'ofis' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'ofis'}
            onClick={() => setView('ofis')}
          >
            Ofis
          </button>
          <button
            className={`view-tab${view === 'ajanlarim' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'ajanlarim'}
            onClick={() => setView('ajanlarim')}
          >
            Ajanlarım
          </button>
          <button
            className={`view-tab${view === 'skills' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'skills'}
            onClick={() => setView('skills')}
          >
            Skills
          </button>
          <button
            className={`view-tab${view === 'saglik' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'saglik'}
            onClick={() => setView('saglik')}
          >
            Sağlık
          </button>
          <button
            className={`view-tab${view === 'arastirmalar' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'arastirmalar'}
            aria-label="Yapılan araştırmalar"
            onClick={() => setView('arastirmalar')}
          >
            Araştırmalar
          </button>
          <button
            className={`view-tab${view === 'yapilacaklar' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'yapilacaklar'}
            onClick={() => setView('yapilacaklar')}
          >
            Yapılacaklar
          </button>
          <button
            className={`view-tab${view === 'ciktilar' ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={view === 'ciktilar'}
            onClick={() => setView('ciktilar')}
          >
            Çıktılar
          </button>
        </nav>

        <main id="icerik">
          {view === 'projeler' ? (
            <>
              <section className="stats" aria-label="Özet">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </section>

              {warning && (
                <p className="notice" role="status">
                  {warning}
                </p>
              )}

              <div className="controls">
                <div className="chips" role="group" aria-label="Tür filtresi">
                  {filters.map((item) => (
                    <button
                      key={item.id}
                      className={`chip${filter === item.id ? ' is-active' : ''}`}
                      type="button"
                      aria-pressed={filter === item.id}
                      onClick={() => setFilter(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <label className="search">
                  <Search size={16} aria-hidden="true" />
                  <span className="sr-only">Projelerde ara</span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ara..."
                  />
                </label>
              </div>

              {loading ? (
                <div className="grid" aria-busy="true" aria-label="Yükleniyor">
                  {[0, 1, 2].map((key) => (
                    <div className="skeleton" key={key} aria-hidden="true">
                      <span className="sk-line sk-line--short" />
                      <span className="sk-line" />
                      <span className="sk-line sk-line--mid" />
                    </div>
                  ))}
                </div>
              ) : visible.length === 0 ? (
                <div className="empty">
                  <p className="empty-title">Burada henüz bir proje yok.</p>
                  <p className="empty-text">Filtreyi veya arama kelimesini değiştirmeyi dene.</p>
                  <button
                    className="btn btn--primary"
                    type="button"
                    onClick={() => {
                      setFilter('tumu')
                      setQuery('')
                    }}
                  >
                    Filtreleri temizle
                  </button>
                </div>
              ) : (
                <>
                  <p className="result-count" role="status">
                    {visible.length} proje gösteriliyor
                    {filter !== 'tumu' ? ` · ${typeLabels[filter]}` : ''}
                  </p>
                  <div className="grid">
                    {visible.map((project, index) => (
                      <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : view === 'donustur' ? (
            <Converter />
          ) : view === 'araclar' ? (
            <ToolsInfo />
          ) : view === 'ofis' ? (
            <AgentOffice />
          ) : view === 'ajanlarim' ? (
            <MyAgents />
          ) : view === 'skills' ? (
            <SkillsBoard />
          ) : view === 'saglik' ? (
            <Health />
          ) : view === 'arastirmalar' ? (
            <Research />
          ) : view === 'yapilacaklar' ? (
            <Todos />
          ) : (
            <Outputs />
          )}
        </main>

        <footer className="footer">
          <span>AI PRODUCTION STUDIO / CONTROL DECK</span>
          <span>Yerel veri veya Supabase · {new Date().getFullYear()}</span>
        </footer>
      </div>
    </>
  )
}
