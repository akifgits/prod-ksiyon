import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { todos } from '../data/todos.js'

const icons = {
  'bekliyor': Circle,
  'sırada': Clock,
  'onay bekliyor': CheckCircle2,
}

export default function Todos() {
  return (
    <section className="research-page" aria-labelledby="yapilacaklar-baslik">
      <div className="converter-head">
        <h2 id="yapilacaklar-baslik">Yapılacaklar</h2>
        <p>
          Bekleyen işler ve sıradaki adımlar. Durum değiştiğinde buradan takip et; bilgi gelince
          ilgili dosyaya yazılır.
        </p>
      </div>

      <div className="task-list">
        {todos.map((todo) => {
          const Icon = icons[todo.status] || Circle
          return (
            <article className="task-item" key={todo.id}>
              <div className="task-head">
                <span className="task-status" data-status={todo.status}>
                  <Icon size={14} aria-hidden="true" /> {todo.status}
                </span>
                <span className="research-category">{todo.category}</span>
              </div>
              <h3 className="task-title">{todo.title}</h3>
              <p className="task-detail">{todo.detail}</p>
              <p className="task-next">
                <strong>Sonraki adım:</strong> {todo.next}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
