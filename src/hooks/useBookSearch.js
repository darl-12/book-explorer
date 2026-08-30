import { useEffect, useState, useCallback } from 'react'

const PAGE_SIZE = 100

export function useBookSearch(submittedQuery) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [numFound, setNumFound] = useState(0)

  useEffect(() => {
    if (!submittedQuery) {
      setBooks([])
      setError(null)
      setNumFound(0)
      setPage(1)
      return
    }

    let ignore = false

    async function fetchBooks() {
      setLoading(true)
      setError(null)
      setPage(1)

      try {
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(submittedQuery)}&limit=${PAGE_SIZE}&page=1`
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error('Something went wrong while fetching books. Please try again.')
        }

        const data = await response.json()
        if (!ignore) {
          setBooks(data.docs || [])
          setNumFound(data.numFound || 0)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Something went wrong.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => {
      ignore = true
    }
  }, [submittedQuery])

  const loadMore = useCallback(async () => {
    if (loadingMore || books.length >= numFound) return

    const nextPage = page + 1
    setLoadingMore(true)

    try {
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(submittedQuery)}&limit=${PAGE_SIZE}&page=${nextPage}`
      const response = await fetch(url)
      if (!response.ok) throw new Error('Something went wrong while fetching more books.')

      const data = await response.json()
      setBooks((prev) => [...prev, ...(data.docs || [])])
      setPage(nextPage)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoadingMore(false)
    }
  }, [books.length, loadingMore, numFound, page, submittedQuery])

  const hasMore = books.length < numFound

  return { books, loading, loadingMore, error, numFound, hasMore, loadMore }
}