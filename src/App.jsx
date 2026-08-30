import { useState } from 'react'
import Home from './pages/Home.jsx'
import Results from './pages/Results.jsx'
import BookDetailsModal from './components/BookDetailsModal.jsx'
import { useBookSearch } from './hooks/useBookSearch.js'
import { useTrendingBooks } from './hooks/useTrendingBooks.js'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [selectedBook, setSelectedBook] = useState(null)
  const [trendingPeriod, setTrendingPeriod] = useState('daily')

  const { books, loading, error, numFound, hasMore, loadMore, loadingMore } = useBookSearch(submittedQuery)
  const trending = useTrendingBooks(trendingPeriod)

  const view = submittedQuery ? 'results' : 'home'

  function handleSubmit() {
    if (inputValue.trim()) {
      setSubmittedQuery(inputValue.trim())
    }
  }

  function handleBack() {
    setSubmittedQuery('')
    setInputValue('')
  }

  return (
    <div className="app-shell">
      {view === 'home' && (
        <Home
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSubmit={handleSubmit}
          trending={trending}
          trendingPeriod={trendingPeriod}
          onTrendingPeriodChange={setTrendingPeriod}
          onSelectBook={setSelectedBook}
        />
      )}

      {view === 'results' && (
        <Results
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSubmit={handleSubmit}
          onBack={handleBack}
          books={books}
          loading={loading}
          error={error}
          onSelectBook={setSelectedBook}
          numFound={numFound}
          hasMore={hasMore}
          loadMore={loadMore}
          loadingMore={loadingMore}
        />
      )}

      {selectedBook && (
        <BookDetailsModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  )
}

export default App