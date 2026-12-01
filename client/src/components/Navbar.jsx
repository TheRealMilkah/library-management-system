
import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { readingList } = useReadingList()
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="text-xl font-bold text-slate-900">
          Library System
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link to="/reading-list" className="hover:text-blue-600">
            Reading List
            <span className="ml-2 rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700">
              {readingList.length}
            </span>
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/space-booking" className="hover:text-blue-600">
                Space Booking
              </Link>

              <span className="text-slate-600">
                Hello, {user?.name || 'User'}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 transition hover:bg-slate-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-600">
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
