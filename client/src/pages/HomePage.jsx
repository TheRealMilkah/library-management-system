
import { useCallback, useEffect, useState } from 'react'
import api from '../api/axios'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import BookGrid from '../components/BookGrid'

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [genres, setGenres] = useState([])
  const [genreError, setGenreError] = useState('')

  const handleSearch = useCallback((searchTerm) => {
    setSearch(searchTerm)
  }, [])

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await api.get('/genres')
        setGenres(response.data)
      } catch (error) {
        setGenreError('Unable to load genres.')
      }
    }

    fetchGenres()
  }, [])

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <header className="bg-slate-900 px-6 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-blue-300">
            Library Management System
          </p>

          <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
            Explore Our Book Collection
          </h1>

          <p className="max-w-2xl text-slate-300">
            Discover books, explore genres and find your next read.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-[1fr_240px]">
          <SearchBar onSearch={handleSearch} />

          <div>
            <label
              htmlFor="genre-filter"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Filter by genre
            </label>

            <select
              id="genre-filter"
              value={genreId}
              onChange={(event) => setGenreId(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All genres</option>

              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>

            {genreError && (
              <p className="mt-2 text-sm text-red-600">
                {genreError}
              </p>
            )}
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Available Books
          </h2>

          <button
            onClick={() => {
              setSearch('')
              setGenreId('')
            }}
            className="text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            Clear filters
          </button>
        </div>

        <BookGrid genreId={genreId} search={search} />
      </section>
    </main>
  )
}

export default HomePage
