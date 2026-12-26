const guide = [
  { memory: 8, models: 'Llama 3.1 8B, Mistral 7B', task: 'Простой чат и учёба' },
  { memory: 12, models: 'Gemma 2 9B', task: 'Чат и работа с текстом' },
  { memory: 16, models: 'Qwen 2.5 14B', task: 'Помощь с кодом' },
  { memory: 24, models: 'Gemma 2 27B', task: 'Сложные задачи' }
]

export default function MemoryGuide() {
  return (
    <section className="section">
      <h2>Сколько видеопамяти нужно</h2>
      <p className="muted">Чем больше памяти, тем крупнее модель поместится. Это примерная оценка.</p>
      <ul className="guide">
        {guide.map((item) => (
          <li key={item.memory}>
            <strong>{item.memory} ГБ</strong>
            <span>{item.models}</span>
            <span className="muted">{item.task}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
