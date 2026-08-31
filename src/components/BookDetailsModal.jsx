import { useEffect, useState } from 'react'

function BookDetailsModal({ book, onClose }) {
  const [subjects, setSubjects] = useState([])
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let ignore = false

    async function fetchDetails() {
      setLoading(true)
      setError(null)
      setExpanded(false)
      try {
        const response = await fetch(`https://openlibrary.org${book.key}.json`)
        if (!response.ok) throw new Error('Could not load extra details.')
        const data = await response.json()
        if (!ignore) {
          setSubjects(Array.isArray(data.subjects) ? data.subjects.slice(0, 10) : [])

          const desc = data.description
          if (typeof desc === 'string') {
            setDescription(desc)
          } else if (desc && typeof desc.value === 'string') {
            setDescription(desc.value)
          } else {
            setDescription('')
          }
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    fetchDetails()
    return () => {
      ignore = true
    }
  }, [book.key])

  const author = book.author_name ? book.author_name.join(', ') : 'Unknown author'
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal-body">
          <div>
            {coverUrl ? (
              <img className="modal-cover" src={coverUrl} alt={`Cover of ${book.title}`} />
            ) : (
              <div className="book-cover no-cover modal-cover">
                <span>{book.title}</span>
              </div>
            )}
          </div>

          <div>
            <h2 className="modal-title">{book.title}</h2>
            <p className="modal-author">by {author}</p>

            <div className="modal-meta">
              <span>
                First published: <strong>{book.first_publish_year || '—'}</strong>
              </span>
              <span>
                Editions: <strong>{book.edition_count || '—'}</strong>
              </span>
            </div>

            {loading && <p>Loading details...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && description && (
              <div className="modal-description">
                <p className={expanded ? '' : 'clamped'}>{description}</p>
                {description.length > 220 && (
                  <button
                    type="button"
                    className="read-more-toggle"
                    onClick={() => setExpanded((prev) => !prev)}
                  >
                    {expanded ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>
            )}

            {!loading && !error && (
              <>
                <h3>Genres</h3>
                <div className="subject-tags">
                  {subjects.length > 0 ? (
                    subjects.map((subject) => (
                      <span className="subject-tag" key={subject}>
                        {subject}
                      </span>
                    ))
                  ) : (
                    <span className="subject-tag">No genre tags available</span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetailsModal