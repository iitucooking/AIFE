const steps = [
  { id: 'choose', title: 'Выберите карту', text: 'Сравните видеокарты по памяти, цене и рейтингу.' },
  { id: 'check', title: 'Проверьте модели', text: 'На странице карты указано, какие нейросети на ней пойдут.' },
  { id: 'save', title: 'Сохраните вариант', text: 'Добавьте карту в избранное, чтобы вернуться к ней позже.' }
]

export default function HowItWorks() {
  return (
    <section className="section">
      <h2>Как это работает</h2>
      <div className="grid">
        {steps.map((step) => (
          <article key={step.id} className="card card-body">
            <h3>{step.title}</h3>
            <p className="muted">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
