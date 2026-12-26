import { Link } from 'react-router-dom'

const brands = [
  { name: 'NVIDIA', image: '/images/nvidia.png', text: 'Лучшая поддержка в программах для нейросетей.' },
  { name: 'AMD', image: '/images/amd.png', text: 'Много видеопамяти за меньшие деньги.' },
  { name: 'Intel', image: '/images/intel.png', text: 'Недорогие карты для первых экспериментов.' }
]

export default function Brands() {
  return (
    <section className="section">
      <h2>Производители</h2>
      <div className="grid">
        {brands.map((brand) => (
          <article key={brand.name} className="card">
            <img src={brand.image} alt={`Видеокарта ${brand.name}`} className="card-image" />
            <div className="card-body">
              <p>{brand.text}</p>
              <Link to={`/catalog?brand=${brand.name}`}>Смотреть карты {brand.name}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
