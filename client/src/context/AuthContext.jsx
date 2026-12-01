
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

const TOKEN_KEY = 'accessToken'
const USER_KEY = 'currentUser'

function getStoredUser() {
  try {
    const savedUser = localStorage.getItem(USER_KEY)
    return savedUser ? JSON.parse(savedUser) : null
  } catch (error) {
    console.error('Unable to load saved user:', error)
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY)
  )

  const [user, setUser] = useState(getStoredUser)

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`
    } else {
      delete api.defaults.headers.common.Authorization
    }
  }, [token])

  const login = async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    })

    const { access_token, user } = response.data

    localStorage.setItem(TOKEN_KEY, access_token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))

    api.defaults.headers.common.Authorization = `Bearer ${access_token}`

    setToken(access_token)
    setUser(user)

    return user
  }

  const register = async (name, email, password) => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
    })

    return response.data
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)

    delete api.defaults.headers.common.Authorization

    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
