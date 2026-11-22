import { useState } from 'react'
import { agents } from '../data/agents.js'

export default function AgentOffice() {
  const [selectedId, setSelectedId] = useState(agents[0].id)
  const selected = agents.find((agent) => agent.id === selectedId) || agents[0]

  return (
    <section className="office" aria-labelledby="ofis-baslik">
      <div className="converter-head">
        <h2 id="ofis-baslik">Ajan Ofisi</h2>
        <p>
          Beş uzman ajan tüm projelerinizde hazır. Bir masaya tıklayarak görevini ve nasıl
          çağrılacağını görebilirsiniz.
        </p>
        <span className="office-online">
          <span className="office-pulse" aria-hidden="true" />
          5 ajan çevrimiçi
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
              onClick={() => setSelectedId(agent.id)}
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
              <span className="desk-label">{agent.name}</span>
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
        <ul className="agent-duties">
          {selected.duties.map((duty) => (
            <li key={duty}>{duty}</li>
          ))}
        </ul>
        <p className="agent-invoke">
          <span>Çağırma:</span> <code>{selected.invoke}</code>
        </p>
      </div>
    </section>
  )
}
