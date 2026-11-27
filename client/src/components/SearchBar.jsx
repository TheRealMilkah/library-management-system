
import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm)
    }, 400)

    return () => {
      clearTimeout(timer)
    }
  }, [searchTerm, onSearch])

  return (
    <div className="w-full">
      <label htmlFor="book-search" className="sr-only">
        Search books by title or author
      </label>

      <input
        id="book-search"
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search by book title or author..."
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  )
}

export default SearchBar
