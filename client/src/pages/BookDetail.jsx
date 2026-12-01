
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api/axios'
import Navbar from '../components/Navbar'

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchBook() {
      try {
        setLoading(true)
        setError('')
        setBook(null)

        const response = await api.get(`/books/${id}`)

        if (!cancelled) {
          setBook(response.data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Unable to load this book. Please try again.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchBook()

    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navbar />
        <p className="py-16 text-center text-slate-500">
          Loading book details...
        </p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <p className="mb-6 text-red-600">{error}</p>
          <Link
            to="/"
            className="font-medium text-blue-600 hover:text-blue-800"
          >
            Back to catalog
          </Link>
        </div>
      </main>
    )
  }

  if (!book) {
    return null
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="px-6 py-12">
        <article className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <Link
            to="/"
            className="mb-8 inline-block text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            ← Back to catalog
          </Link>

          <div className="mb-6">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              {book.genre?.name || 'Uncategorized'}
            </span>
          </div>

          <h1 className="mb-3 text-3xl font-bold text-slate-900">
            {book.title}
          </h1>

          <p className="mb-8 text-lg text-slate-600">
            By {book.author}
          </p>

          <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">ISBN</p>
              <p className="mt-1 font-medium text-slate-900">
                {book.isbn}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Genre</p>
              <p className="mt-1 font-medium text-slate-900">
                {book.genre?.name || 'Uncategorized'}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Total copies</p>
              <p className="mt-1 font-medium text-slate-900">
                {book.totalCopies}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Available copies</p>
              <p className="mt-1 font-medium text-slate-900">
                {book.availableCopies}
              </p>
            </div>
          </div>
        </article>
      </div>
    </main>
  )
}

export default BookDetail
