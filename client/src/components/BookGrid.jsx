
import { useEffect, useState } from 'react'
import api from '../api/axios'
import BookCard from './BookCard'

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchBooks() {
      try {
        setLoading(true)
        setError('')

        const params = {
          page: 1,
          limit: 50,
        }

        if (genreId) {
          params.genreId = genreId
        }

        if (search.trim()) {
          params.search = search.trim()
        }

        const response = await api.get('/books', { params })

        if (!cancelled) {
          setBooks(response.data.data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Unable to load books. Please try again.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => {
      cancelled = true
    }
  }, [genreId, search])

  if (loading) {
    return (
      <p className="py-10 text-center text-slate-500">
        Loading books...
      </p>
    )
  }

  if (error) {
    return (
      <div className="py-10 text-center">
        <p className="mb-4 text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <p className="py-10 text-center text-slate-500">
        No books found. Try another search or genre.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid
