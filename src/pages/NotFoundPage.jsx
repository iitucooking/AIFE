import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Страница не найдена | AIFE'
  }, [])

  return (
    <section className="hero">
      <h1>404</h1>
      <p>Такой страницы нет.</p>
      <Link to="/" className="button button-primary">На главную</Link>
    </section>
  )
}
