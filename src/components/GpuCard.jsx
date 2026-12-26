import { memo } from 'react'
import { Link } from 'react-router-dom'
import Badge from './Badge'
import Button from './Button'

function GpuCard({ gpu, isFavorite, onToggleFavorite }) {
  return (
    <article className="card">
      <img src={gpu.image} alt={`Видеокарта ${gpu.name}`} className="card-image" />
      <div className="card-body">
        <Badge>{gpu.brand}</Badge>
        <h2 className="card-title">
          <Link to={`/catalog/${gpu.id}`}>{gpu.name}</Link>
        </h2>
        <p className="muted">{gpu.vram} ГБ видеопамяти · рейтинг {gpu.rating}</p>
        <p className="price">{gpu.price.toLocaleString('ru-RU')} ₸</p>
        <Button variant={isFavorite ? 'primary' : 'outline'} onClick={() => onToggleFavorite(gpu.id)}>
          {isFavorite ? '♥ В избранном' : '♡ В избранное'}
        </Button>
      </div>
    </article>
  )
}

export default memo(GpuCard)
