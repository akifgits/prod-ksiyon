import { ChevronDown, ExternalLink } from 'lucide-react'
import { acquiredSkills, examinedSkills } from '../data/skills.js'

export default function SkillsBoard() {
  return (
    <section className="research-page" aria-labelledby="skills-baslik">
      <div className="converter-head">
        <h2 id="skills-baslik">Skills</h2>
        <p>
          Şu ana kadar incelediğim beceri ve depolar, kontrol kararlarıyla birlikte. Karar dili:
          KURMA (kurma), DİKKAT (olduğu gibi kurma, parça uyarlanabilir), ŞİMDİLİK TEMİZ GÖRÜNÜYOR,
          KULLANILIYOR (zaten kurulu üretim hattı). Hiçbiri onaysız kurulmadı.
        </p>
      </div>

      <div className="research-list">
        {examinedSkills.map((skill) => (
          <details className="research-entry" key={skill.id}>
            <summary className="research-entry-head">
              <span className="research-meta">
                <span className="research-category">{skill.decision}</span>
                <time dateTime={skill.date}>{skill.date}</time>
              </span>
              <span className="research-title-row">
                <span className="research-title">{skill.name}</span>
                <ChevronDown className="research-chevron" size={18} aria-hidden="true" />
              </span>
              {skill.url && (
                <a
                  className="research-link"
                  href={skill.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  title={skill.url}
                  onClick={(event) => event.stopPropagation()}
                >
                  {skill.source}
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              )}
              <span className="research-hint research-hint--closed">Ayrıntı için tıkla</span>
              <span className="research-hint research-hint--open">Ayrıntıları gizle</span>
            </summary>

            <div className="research-body">
              <p className="research-summary">{skill.note}</p>
              <p className="research-conclusion">Kaynak: {skill.source}</p>
            </div>
          </details>
        ))}
      </div>

      <div className="converter-head" style={{ marginTop: 32 }}>
        <h2 id="beceriler-baslik">Beceriler</h2>
        <p>
          İncelemelerden sıfırdan uyarlanarak ajan becerilerine eklenenler. Kurulum yapılmadı;
          her parça kendi sözlerimizle ve onay kapılarımızla yeniden yazıldı.
        </p>
      </div>

      <div className="research-list">
        {acquiredSkills.map((skill) => (
          <details className="research-entry" key={skill.id}>
            <summary className="research-entry-head">
              <span className="research-meta">
                <span className="research-category">{skill.agent}</span>
                <time dateTime={skill.date}>{skill.date}</time>
              </span>
              <span className="research-title-row">
                <span className="research-title">{skill.name}</span>
                <ChevronDown className="research-chevron" size={18} aria-hidden="true" />
              </span>
              <span className="research-hint research-hint--closed">Ayrıntı için tıkla</span>
              <span className="research-hint research-hint--open">Ayrıntıları gizle</span>
            </summary>

            <div className="research-body">
              <p className="research-summary">{skill.note}</p>
              <p className="research-conclusion">Dosya: {skill.file}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
