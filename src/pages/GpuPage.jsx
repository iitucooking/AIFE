import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Message from '../components/Message'
import { useFavorites } from '../context/FavoritesContext'
import { useGpus } from '../hooks/useGpus'

export default function GpuPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { gpus, loading, error, retry } = useGpus()
  const { favoriteIds, toggleFavorite } = useFavorites()

  const gpu = gpus.find((item) => item.id === id)
  const title = gpu ? gpu.name : 'Видеокарта'

  useEffect(() => {
    document.title = `${title} | AIFE`
  }, [title])

  if (loading) return <Message text="Загружаем видеокарту..." loading />
  if (error) return <Message text={error}><Button onClick={retry}>Повторить</Button></Message>
  if (!gpu) return <Message text="Такой видеокарты нет"><Link to="/catalog">Перейти в каталог</Link></Message>

  const isFavorite = favoriteIds.includes(gpu.id)

  return (
    <>
      <Button variant="outline" onClick={() => navigate(-1)}>← Назад</Button>

      <article className="details">
        <img src={gpu.image} alt={`Видеокарта ${gpu.name}`} className="details-image" />

        <div>
          <Badge>{gpu.brand}</Badge>
          <h1>{gpu.name}</h1>
          <p>{gpu.description}</p>
          <ul>
            <li>Видеопамять: {gpu.vram} ГБ</li>
            <li>Энергопотребление: {gpu.power} Вт</li>
            <li>Рейтинг: {gpu.rating} из 5</li>
          </ul>

          <h2>Какие нейросети пойдут</h2>
          <ul>
            {gpu.models.map((model) => (
              <li key={model}>{model}</li>
            ))}
          </ul>
          <p className="muted">Примерная оценка для сжатых версий моделей.</p>

          <p className="price">{gpu.price.toLocaleString('ru-RU')} ₸</p>
          <Button variant={isFavorite ? 'outline' : 'primary'} onClick={() => toggleFavorite(gpu.id)}>
            {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          </Button>
        </div>
      </article>
    </>
  )
}
