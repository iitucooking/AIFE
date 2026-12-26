import { Link } from 'react-router-dom'

export default function CallToAction() {
  return (
    <section className="section call-to-action">
      <h2>Готовы выбрать видеокарту?</h2>
      <p>Сравните карты и сохраните подходящие в избранное.</p>
      <Link to="/catalog" className="button button-outline">Перейти в каталог</Link>
    </section>
  )
}
