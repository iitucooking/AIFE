import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <h1>Нейросети на вашем компьютере</h1>
      <p>AIFE помогает выбрать видеокарту для запуска нейросетей без облака и подписок.</p>
      <Link to="/catalog" className="button button-primary">Открыть каталог</Link>
    </section>
  )
}
