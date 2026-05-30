import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const AuthContext = createContext(null)

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
const AUTH_STORAGE_KEY = 'uits-peer-auth'

const DEFAULT_USER = {
  name: 'chatok junior',
  email: 'chatok@uits.edu.bd',
  avatar: 'CJ',
  role: 'Student',

  // Social metrics (read-only)
  totalPosts: 12,
  followers: 84,
  following: 37,

  // Personal info (editable)
  dateOfBirth: '2002-05-14',
  phone: '+880 1700-000000',
  gender: 'Male',

  // UITS academic info (editable) — set to null to test placeholder state
  uits: {
    department: 'Computer Science & Engineering',
    batch: '52',
    studentId: '021-52-0042',
  },
}

function createAvatar(name, email) {
  const source = name || email || 'UP'
  const initials = source
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return initials || 'UP'
}

function normalizeUser(user) {
  if (!user) return null

  const fullName = user.fullName || user.name || DEFAULT_USER.name
  const email = user.email || DEFAULT_USER.email

  return {
    ...DEFAULT_USER,
    ...user,
    name: fullName,
    fullName,
    email,
    avatar: user.avatar || createAvatar(fullName, email),
    role: user.role || DEFAULT_USER.role,
    profilePicUrl: user.profilePicUrl || null,
    uits: user.uits || DEFAULT_USER.uits,
    totalPosts: user.totalPosts ?? DEFAULT_USER.totalPosts,
    followers: user.followers ?? DEFAULT_USER.followers,
    following: user.following ?? DEFAULT_USER.following,
  }
}

function readStoredAuth() {
  if (typeof window === 'undefined') {
    return { user: null, token: '' }
  }

  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return { user: null, token: '' }

    const parsed = JSON.parse(raw)
    return {
      user: parsed.user ? normalizeUser(parsed.user) : null,
      token: parsed.token || '',
    }
  } catch {
    return { user: null, token: '' }
  }
}

function persistAuth(user, token) {
  if (typeof window === 'undefined') return

  if (!user && !token) {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    return
  }

  window.localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({ user, token })
  )
}

export function AuthProvider({ children }) {
  const storedAuth = readStoredAuth()
  const [user, setUser] = useState(storedAuth.user)
  const [token, setToken] = useState(storedAuth.token)
  const [authReady, setAuthReady] = useState(false)
  const restoreRequestIdRef = useRef(0)

  const saveAuth = useCallback((nextUser, nextToken) => {
    setUser(nextUser)
    setToken(nextToken)
    persistAuth(nextUser, nextToken)
  }, [])

  const login = useCallback((nextUser = DEFAULT_USER) => {
    saveAuth(normalizeUser(nextUser), '')
  }, [saveAuth])

  const logout = useCallback(() => {
    // Invalidate any in-flight restore request so it cannot re-authenticate after logout.
    restoreRequestIdRef.current += 1
    saveAuth(null, '')
  }, [saveAuth])

  const updateUser = (fields) => {
    setUser((prev) => {
      if (!prev) return prev

      const nextUser = normalizeUser({
        ...prev,
        ...fields,
        uits: fields.uits ? { ...prev.uits, ...fields.uits } : prev.uits,
      })

      persistAuth(nextUser, token)
      return nextUser
    })
  }

  const beginGoogleOAuth = async () => {
    const response = await fetch(`${API_BASE_URL}/api/auth/oauth2/google`)

    if (!response.ok) {
      throw new Error('Unable to start Google sign-in.')
    }

    const data = await response.json()
    const authorizationPath = data?.authorizationPath

    if (!authorizationPath) {
      throw new Error('Google authorization path is missing.')
    }

    const redirectTarget = authorizationPath.startsWith('http')
      ? authorizationPath
      : `${API_BASE_URL}${authorizationPath}`

    window.location.assign(redirectTarget)
  }

  const completeOAuthRedirect = useCallback(async (jwtToken) => {
    const trimmedToken = jwtToken?.trim()

    if (!trimmedToken) {
      throw new Error('Missing OAuth token.')
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${trimmedToken}`,
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Unable to load the authenticated user.')
    }

    const userResponse = await response.json()
    const nextUser = normalizeUser(userResponse)
    saveAuth(nextUser, trimmedToken)
    return nextUser
  }, [saveAuth])

  const logoutFromServer = useCallback(async () => {
    try {
      await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // Ignore network/backend logout failures and still clear local auth state.
    }
  }, [])

  const logoutSafely = useCallback(async () => {
    await logoutFromServer()
    logout()
  }, [logout, logoutFromServer])

  useEffect(() => {
    let cancelled = false
    const requestId = restoreRequestIdRef.current

    const restoreSession = async () => {
      if (!token || user) {
        if (!cancelled) setAuthReady(true)
        return
      }

      try {
        await completeOAuthRedirect(token)
      } catch {
        logout()
      } finally {
        if (!cancelled && requestId === restoreRequestIdRef.current) {
          setAuthReady(true)
        }
      }
    }

    restoreSession()

    return () => {
      cancelled = true
    }
  }, [completeOAuthRedirect, logout, token, user])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout: logoutSafely,
        isAuth: !!user,
        authReady,
        updateUser,
        beginGoogleOAuth,
        completeOAuthRedirect,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
