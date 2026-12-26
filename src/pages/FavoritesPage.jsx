import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import GpuCard from '../components/GpuCard'
import Message from '../components/Message'
import { useFavorites } from '../context/FavoritesContext'
import { useGpus } from '../hooks/useGpus'

export default function FavoritesPage() {
  const { gpus, loading, error, retry } = useGpus()
  const { favoriteIds, toggleFavorite } = useFavorites()
  const favoriteGpus = gpus.filter((gpu) => favoriteIds.includes(gpu.id))

  useEffect(() => {
    document.title = 'Избранное | AIFE'
  }, [])

  if (loading) return <Message text="Загружаем избранное..." loading />
  if (error) return <Message text={error}><Button onClick={retry}>Повторить</Button></Message>

  return (
    <>
      <h1>Избранное</h1>

      {favoriteGpus.length === 0 ? (
        <Message text="Вы пока ничего не добавили">
          <Link to="/catalog">Перейти в каталог</Link>
        </Message>
      ) : (
        <div className="grid">
          {favoriteGpus.map((gpu) => (
            <GpuCard key={gpu.id} gpu={gpu} isFavorite onToggleFavorite={toggleFavorite} />
          ))}
        </div>
      )}
    </>
  )
}
