import { ExternalLink, FolderOpen, Sparkles } from 'lucide-react'
import { myagents } from '../data/myagents.js'

export default function MyAgents() {
  return (
    <section className="research-page" aria-labelledby="ajanlarim-baslik">
      <div className="converter-head">
        <h2 id="ajanlarim-baslik">Ajanlarım</h2>
        <p>
          Ajanlarim klasöründeki yerel ekip. Her biri tek işe odaklanır; kopyala-yapıştır ile
          ücretsiz Claude veya ChatGPT sohbetinde çalışır. Ofis sekmesindeki global ajanların yerel
          hâli buradadır; ortak kural hepsinde aynı: yazan ajan, onaylayan ve gönderen sensin.
        </p>
        <span className="myagents-count">{myagents.length} yerel ajan · hepsi sade Türkçe</span>
      </div>

      <div className="myagents-grid">
        {myagents.map((agent) => (
          <article className="myagent-card" data-accent={agent.accent} key={agent.id}>
            <div className="myagent-head">
              <span className="myagent-badge" style={{ background: agent.color }} aria-hidden="true">
                {agent.initial}
              </span>
              <div>
                <h3 className="myagent-name">{agent.name}</h3>
                <p className="myagent-role">{agent.role}</p>
              </div>
            </div>

            <p className="myagent-summary">{agent.summary}</p>

            <ul className="myagent-abilities">
              {agent.abilities.map((ability) => (
                <li key={ability}>{ability}</li>
              ))}
            </ul>

            <p className="myagent-first">
              <Sparkles size={13} aria-hidden="true" />
              <span>İlk çıktı: {agent.firstOutput}</span>
            </p>

            <div className="myagent-meta">
              <span className="myagent-folder">
                <FolderOpen size={12} aria-hidden="true" />
                <code>{agent.folder}</code>
              </span>
              {agent.office !== '—' ? (
                <a
                  className="myagent-office"
                  href="#ofis"
                  onClick={(event) => {
                    event.preventDefault()
                    const tab = [...document.querySelectorAll('.view-tab')].find(
                      (button) => button.textContent.trim() === 'Ofis',
                    )
                    tab?.click()
                  }}
                >
                  Ofis karşılığı: {agent.office}
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              ) : (
                <span className="myagent-office myagent-office--none">Ofis karşılığı yok</span>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="myagents-usage">
        Nasıl çalışır: her ajanın <code>AGENT.md</code> kimliği, <code>skills/</code> klasöründe
        adım adım becerileri ve <code>MEMORY.md</code> dosyasında öğrendikleri var. Dosya
        okuyamayan araçlarda (tarayıcıdaki Claude, ChatGPT) <code>tarayici-icin/</code> altındaki
        tek dosyalık hâlini sohbete yapıştır; iş bitince sana “Merkez güncellemesi” verir.
      </p>
    </section>
  )
}
