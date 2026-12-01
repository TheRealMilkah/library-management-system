
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BookCard from '../components/BookCard'
import { useReadingList } from '../context/ReadingListContext'

function ReadingListPage() {
  const { readingList, clearList } = useReadingList()

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              My Reading List
            </h1>

            <p className="mt-2 text-slate-600">
              You have {readingList.length}{' '}
              {readingList.length === 1 ? 'book' : 'books'} in your reading list.
            </p>
          </div>

          {readingList.length > 0 && (
            <button
              type="button"
              onClick={clearList}
              className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
            >
              Clear Reading List
            </button>
          )}
        </div>

        {readingList.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
            <h2 className="mb-3 text-xl font-semibold text-slate-900">
              Your reading list is empty
            </h2>

            <p className="mb-6 text-slate-600">
              Browse the catalogue and add books you would like to read.
            </p>

            <Link
              to="/"
              className="inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
            >
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {readingList.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default ReadingListPage
