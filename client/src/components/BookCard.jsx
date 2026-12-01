
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList()

  const isAdded = readingList.some(
    (item) => item.id === book.id
  )

  const handleReadingList = () => {
    if (isAdded) {
      removeBook(book.id)
    } else {
      addBook(book)
    }
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {book.genre?.name || 'Uncategorized'}
        </span>
      </div>

      <h2 className="mb-2 text-lg font-semibold text-slate-900">
        {book.title}
      </h2>

      <p className="mb-4 text-sm text-slate-600">
        By {book.author}
      </p>

      <div className="mb-5 space-y-2 text-sm text-slate-500">
        <p>ISBN: {book.isbn}</p>
        <p>
          Available copies: {book.availableCopies} of {book.totalCopies}
        </p>
      </div>

      <div className="mt-auto space-y-3">
        <Link
          to={`/books/${book.id}`}
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>

        <button
          type="button"
          onClick={handleReadingList}
          className={`w-full rounded-lg px-4 py-2 text-sm font-medium transition ${
            isAdded
              ? 'bg-red-50 text-red-700 hover:bg-red-100'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {isAdded ? 'Remove from Reading List' : 'Add to Reading List'}
        </button>
      </div>
    </article>
  )
}

export default BookCard
