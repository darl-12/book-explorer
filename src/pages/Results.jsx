import SearchBar from '../components/SearchBar.jsx'
import BookGrid from '../components/BookGrid.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'

function Results({
  inputValue,
  onInputChange,
  onSubmit,
  onBack,
  books,
  loading,
  error,
  onSelectBook,
  numFound,
  hasMore,
  loadMore,
  loadingMore,
}) {
  return (
    <>
      <div className="results-header">
        <div className="back-row">
          <button className="back-button" onClick={onBack} aria-label="Back to home">
            <span className="arrow" />
          </button>
          <h2 className="results-title">Search Results</h2>
        </div>
        <SearchBar
          className="top"
          value={inputValue}
          onChange={onInputChange}
          onSubmit={onSubmit}
        />
      </div>

      <div className="panel">
        {loading && <LoadingSpinner />}

        {!loading && error && (
          <div className="state-block">
            <p className="state-title">Something went wrong</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && books.length === 0 && (
          <div className="state-block">
            <p className="state-title">No books found.</p>
            <p>Try a different title or author.</p>
          </div>
        )}

        {!loading && !error && books.length > 0 && (
          <>
            <p className="results-count">
              Showing {books.length} of {numFound} results
            </p>
            <BookGrid books={books} onSelectBook={onSelectBook} />

            {hasMore && (
              <button
                className="load-more-button"
                onClick={loadMore}
                disabled={loadingMore}
              >
                {loadingMore ? 'Loading...' : 'Load more'}
              </button>
            )}
          </>
        )}
      </div>
    </>
  )
}

export default Results