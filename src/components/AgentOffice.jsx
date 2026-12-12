import { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import { agents } from '../data/agents.js'

export default function AgentOffice() {
  const [selectedId, setSelectedId] = useState(agents[0].id)
  const [task, setTask] = useState('')
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [apiError, setApiError] = useState('')
  const [configured, setConfigured] = useState(null)
  const selected = agents.find((agent) => agent.id === selectedId) || agents[0]
  const localCount = agents.filter((agent) => agent.scope === 'yerel').length
  const globalCount = agents.length - localCount
  const isLocal = selected.scope === 'yerel'

  useEffect(() => {
    let active = true
    fetch('/api/agent/status')
      .then((response) => response.json())
      .then((data) => {
        if (active) setConfigured(Boolean(data.configured))
      })
      .catch(() => {
        if (active) setConfigured(false)
      })
    return () => {
      active = false
    }
  }, [])

  async function submitTask(event) {
    event.preventDefault()
    const clean = task.trim()
    if (!clean || busy || isLocal) return
    setBusy(true)
    setReply('')
    setApiError('')
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ agentId: selectedId, task: clean }),
      })
      const data = await response.json()
      if (!response.ok) {
        if (data.configured === false) setConfigured(false)
        throw new Error(data.error || `HTTP ${response.status}`)
      }
      setReply(data.reply)
    } catch (error) {
      setApiError(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="office" aria-labelledby="ofis-baslik">
      <div className="converter-head">
        <h2 id="ofis-baslik">Ajan Ofisi</h2>
        <p>
          {globalCount} global ajan ve {localCount} yerel ajan birlikte listeleniyor. Bir masaya
          tıklayarak görevini ve nasıl çağrılacağını görebilirsiniz.
        </p>
        <span className="office-online">
          <span className="office-pulse" aria-hidden="true" />
          {agents.length} ajan · {globalCount} global · {localCount} yerel
        </span>
      </div>

      <div className="office-scene" role="group" aria-label="Ajan masaları">
        <div className="office-wall" aria-hidden="true">
          <div className="office-window">
            <span />
            <span />
          </div>
          <div className="office-board">AAS · EKİP</div>
          <div className="office-plant">
            <i />
            <i />
            <i />
          </div>
        </div>

        <div className="office-desks">
          {agents.map((agent, index) => (
            <button
              key={agent.id}
              className={`desk${selectedId === agent.id ? ' is-selected' : ''}`}
              data-accent={agent.accent}
              type="button"
              aria-pressed={selectedId === agent.id}
              onClick={() => {
                setSelectedId(agent.id)
                setReply('')
                setApiError('')
              }}
            >
              <span className="desk-monitor" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span
                className="desk-person"
                style={{ '--agent': agent.color, animationDelay: `${index * 0.4}s` }}
                aria-hidden="true"
              >
                <span className="person-head">{agent.initial}</span>
                <span className="person-body" />
              </span>
              <span className="desk-surface" aria-hidden="true" />
              <span className="desk-label">
                {agent.name}
                {agent.scope === 'yerel' ? ' · yerel' : ''}
              </span>
            </button>
          ))}
        </div>
        <div className="office-floor" aria-hidden="true" />
      </div>

      <div className="agent-detail" data-accent={selected.accent} aria-live="polite">
        <div className="agent-detail-head">
          <span className="agent-badge" style={{ background: selected.color }} aria-hidden="true">
            {selected.initial}
          </span>
          <div>
            <h3>{selected.name}</h3>
            <p className="agent-role">{selected.role}</p>
          </div>
        </div>
        <p className="agent-desc">{selected.description}</p>
        <div className="agent-section">
          <h4>Yapabildikleri</h4>
          <ul className="agent-abilities">
            {selected.abilities.map((ability) => (
              <li key={ability}>{ability}</li>
            ))}
          </ul>
        </div>

        <div className="agent-section">
          <h4>Nasıl kullanılır?</h4>
          <ul className="agent-examples">
            {selected.examples.map((example) => (
              <li key={example}>
                <code>{example}</code>
              </li>
            ))}
          </ul>
          <p className="agent-invoke">
            <span>Çağırma:</span> <code>{selected.invoke}</code>
          </p>
          <p className="agent-file">
            Tanım dosyası: <code>{selected.file}</code>
          </p>
          {selected.office && (
            <p className="agent-file">
              Ofis karşılığı: <code>{selected.office}</code>
            </p>
          )}
        </div>
      </div>

      <form className="agent-task" onSubmit={submitTask}>
        <div className="agent-task-head">
          <h3>{selected.name} — {isLocal ? 'Yerel ajan' : 'Görev ver'}</h3>
          <span className="agent-task-note">
            {isLocal
              ? 'Bu yerel ajan kopyala-yapıştır ile çalışır; site üzerinden görev gönderimi yapılmaz.'
              : `Yazdığınız metin ${selected.name} ajanının talimatlarıyla birlikte dış model API'sine gönderilir. Gizli bilgi yazmayın.`}
          </span>
        </div>

        {isLocal ? (
          <p className="notice" role="status">
            Yerel ajanlar OpenCode ya da Claude/ChatGPT sohbetinde çalışır. Model çağrısı bu
            siteden yapılmaz; ilgili AGENT.md dosyasını Ajanlarım sekmesinden açın.
          </p>
        ) : configured === false && (
          <p className="notice" role="status">
            Şimdilik ajanlar OpenCode içinde çalışıyor; site üzerinden model çağrısı kapalı.
            İsterseniz sunucunun <code>.env</code> dosyasına <code>AGENT_API_KEY</code> ekleyerek
            bu alanı etkinleştirebilirsiniz.
          </p>
        )}

        <label className="sr-only" htmlFor="agent-gorev">
          {selected.name} ajanına görev
        </label>
        <textarea
          id="agent-gorev"
          value={task}
          onChange={(event) => setTask(event.target.value)}
          placeholder={`${selected.name} ajanına bir görev yazın...`}
          rows={3}
          maxLength={4000}
          disabled={configured === false || isLocal}
        />

        <div className="agent-task-actions">
          <button className="btn btn--primary" type="submit" disabled={busy || !task.trim() || configured === false || isLocal}>
            <Send size={15} aria-hidden="true" />
            {busy ? 'Gönderiliyor…' : 'Gönder'}
          </button>
          <span className="agent-task-count">{task.length} / 4000</span>
        </div>

        {apiError && (
          <p className="notice" role="alert">
            {apiError}
          </p>
        )}
        {reply && (
          <div className="agent-reply" role="status">
            <strong>{selected.name} yanıtı</strong>
            <p>{reply}</p>
          </div>
        )}
      </form>
    </section>
  )
}
