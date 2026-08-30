function SearchBar({ value, onChange, onSubmit, className = '', placeholder }) {
  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    onSubmit();
  }

  return (
    <form className={`search-bar ${className}`} onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || 'Search by title or author'}
      />
      <button type="submit">Search</button>
    </form>
  )
}

export default SearchBar