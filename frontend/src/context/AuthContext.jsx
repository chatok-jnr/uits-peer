import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Simulated user — no real backend
const MOCK_USER = {
  name: 'chatok junior',
  email: 'chatok@uits.edu.bd',
  avatar: 'CJ',
  role: 'Student',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // null = logged out

  const login = () => setUser(MOCK_USER)
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuth: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
