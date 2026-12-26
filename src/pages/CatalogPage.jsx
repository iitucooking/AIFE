import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import GpuCard from '../components/GpuCard'
import Message from '../components/Message'
import { useFavorites } from '../context/FavoritesContext'
import { useGpus } from '../hooks/useGpus'

export default function CatalogPage() {
  const { gpus, loading, error, retry } = useGpus()
  const { favoriteIds, toggleFavorite } = useFavorites()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('cheap')
  const [searchParams, setSearchParams] = useSearchParams()
  const brand = searchParams.get('brand') || ''

  useEffect(() => {
    document.title = 'Каталог | AIFE'
  }, [])

  const visibleGpus = useMemo(() => {
    const filtered = gpus.filter((gpu) => {
      const matchesSearch = gpu.name.toLowerCase().includes(search.trim().toLowerCase())
      const matchesBrand = brand === '' || gpu.brand === brand
      return matchesSearch && matchesBrand
    })

    return filtered.sort((a, b) => {
      if (sort === 'cheap') return a.price - b.price
      if (sort === 'expensive') return b.price - a.price
      return b.rating - a.rating
    })
  }, [gpus, search, brand, sort])

  function handleBrandChange(event) {
    const value = event.target.value
    setSearchParams(value ? { brand: value } : {})
  }

  function resetFilters() {
    setSearch('')
    setSearchParams({})
  }

  if (loading) return <Message text="Загружаем видеокарты..." loading />
  if (error) return <Message text={error}><Button onClick={retry}>Повторить</Button></Message>

  return (
    <>
      <h1>Каталог видеокарт</h1>

      <div className="filters">
        <div className="field">
          <label htmlFor="search">Поиск</label>
          <input
            id="search"
            type="search"
            placeholder="Например, RTX"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="brand">Производитель</label>
          <select id="brand" value={brand} onChange={handleBrandChange}>
            <option value="">Все</option>
            <option value="NVIDIA">NVIDIA</option>
            <option value="AMD">AMD</option>
            <option value="Intel">Intel</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="sort">Сортировка</label>
          <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="cheap">Сначала дешевле</option>
            <option value="expensive">Сначала дороже</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>

        <Button variant="outline" onClick={resetFilters} disabled={!search && !brand}>Сбросить</Button>
      </div>

      {visibleGpus.length === 0 ? (
        <Message text="Ничего не найдено. Измените поиск или сбросьте фильтры." />
      ) : (
        <div className="grid">
          {visibleGpus.map((gpu) => (
            <GpuCard
              key={gpu.id}
              gpu={gpu}
              isFavorite={favoriteIds.includes(gpu.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  )
}
