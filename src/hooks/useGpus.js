import { useEffect, useState } from 'react'

export function useGpus() {
  const [gpus, setGpus] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    const controller = new AbortController()

    async function loadGpus() {
      try {
        const response = await fetch('/api/gpus.json', { signal: controller.signal })
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`)

        const data = await response.json()
        setGpus(data)
        setLoading(false)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError('Не удалось загрузить видеокарты')
        setLoading(false)
      }
    }

    loadGpus()

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setError('')
    setLoading(true)
    setAttempt(attempt + 1)
  }

  return { gpus, loading, error, retry }
}
