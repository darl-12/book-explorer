import BookCard from './BookCard.jsx'

function BookGrid({ books, onSelectBook }) {
  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.key} book={book} onSelect={onSelectBook} />
      ))}
    </div>
  )
}

export default BookGrid
