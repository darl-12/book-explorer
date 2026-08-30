import { useEffect, useState } from 'react'

export function useTrendingBooks(period = 'daily') {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function fetchTrending() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(`https://openlibrary.org/trending/${period}.json`)
        if (!response.ok) throw new Error('bad response')
        const data = await response.json()
        const works = data.works || []

        if (!ignore) setBooks(works)
      } catch (err) {
        if (!ignore) setError('Could not load trending books right now.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    fetchTrending()
    return () => {
      ignore = true
    }
  }, [period])

  return { books, loading, error }
}