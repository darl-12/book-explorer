function BookCard({ book, onSelect }) {
  const author = book.author_name ? book.author_name[0] : 'Unknown author'
  const year = book.first_publish_year || '—'
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null

  return (
    <button className="book-card" onClick={() => onSelect(book)}>
      <div className={`book-cover ${coverUrl ? '' : 'no-cover'}`}>
        {coverUrl ? (
          <img src={coverUrl} alt={`Cover of ${book.title}`} loading="lazy" />
        ) : (
          <span>{book.title}</span>
        )}
      </div>
      <p className="book-title">{book.title}</p>
      <p className="book-author">{author}</p>
      <p className="book-year">{year}</p>
    </button>
  )
}

export default BookCard