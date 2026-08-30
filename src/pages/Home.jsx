import SearchBar from '../components/SearchBar.jsx'
import BookGrid from '../components/BookGrid.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import book from '../assets/book.png'

const TABS = [
  { id: 'daily', label: 'Today' },
  { id: 'weekly', label: 'This Week' },
  { id: 'monthly', label: 'This Month' },
]

function Home({
  inputValue,
  onInputChange,
  onSubmit,
  trending,
  trendingPeriod,
  onTrendingPeriodChange,
  onSelectBook,
}) {
  return (
    <>
      <section className="homepage">
        <div>
          <h1 className="homepage-title">Book Explorer</h1>
          <p className="homepage-tagline">i hope you find what you long for..</p>
          <SearchBar value={inputValue} onChange={onInputChange} onSubmit={onSubmit} />
        </div>
        <div className="homepageBook">
          <img src={book} alt="book2" />
        </div>
      </section>

      <div className="panel">
        <div className="section-heading">
          <h2>Popular Books</h2>
          <div className="tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={tab.id === trendingPeriod ? 'active' : ''}
                onClick={() => onTrendingPeriodChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {trending.loading && <LoadingSpinner label="Loading trending books..." />}
        {trending.error && <div className="state-block">{trending.error}</div>}
        {!trending.loading && !trending.error && (
          <BookGrid books={trending.books} onSelectBook={onSelectBook} />
        )}
      </div>
    </>
  )
}

export default Home