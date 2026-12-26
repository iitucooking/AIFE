import { useState } from 'react'

const questions = [
  { id: 'internet', question: 'Нужен ли интернет?', answer: 'Только чтобы скачать модель. Потом она работает без интернета.' },
  { id: 'memory', question: 'Почему важна видеопамять?', answer: 'Модель загружается в память видеокарты. Если места не хватает, она работает медленно или не запускается.' },
  { id: 'price', question: 'Нужно ли платить за модели?', answer: 'Модели на нашем сайте можно скачать бесплатно.' }
]

export default function Faq() {
  const [openId, setOpenId] = useState(null)

  return (
    <section className="section">
      <h2>Частые вопросы</h2>
      {questions.map((item) => {
        const isOpen = openId === item.id

        return (
          <div key={item.id} className="faq-item">
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              {item.question}
              <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <p className="faq-answer">{item.answer}</p>}
          </div>
        )
      })}
    </section>
  )
}
