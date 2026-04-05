import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { label: 'Home',    to: '/' },
  { label: 'Blogs',   to: '/blogs' },
  { label: 'Profile', to: '/profile' },
]

export default function Navbar() {
  const { isAuth, user, login, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-ink-200 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-md bg-brand-500 flex items-center justify-center text-white font-display font-bold text-sm select-none">
            UP
          </span>
          <span className="font-display font-semibold text-ink-900 text-lg leading-none">
            UITS <span className="text-brand-500">Peer</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {isAuth && NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === to
                  ? 'text-brand-600 bg-brand-50'
                  : 'text-ink-600 hover:text-ink-900 hover:bg-ink-100'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth actions — desktop */}
        <div className="hidden md:flex items-center gap-3">
          {isAuth ? (
            <>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold select-none">
                  {user.avatar}
                </span>
                <span className="text-sm font-medium text-ink-700">{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="px-4 py-1.5 rounded-md border border-ink-300 text-sm text-ink-600 hover:border-ink-400 hover:text-ink-800 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-4 py-1.5 rounded-md text-sm text-ink-600 hover:text-ink-900 border border-transparent hover:border-ink-200 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 rounded-md bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-ink-600 hover:bg-ink-100"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-ink-100 bg-white px-4 pb-4 pt-2 space-y-1">
          {isAuth && NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                pathname === to
                  ? 'text-brand-600 bg-brand-50'
                  : 'text-ink-600 hover:bg-ink-100'
              }`}
            >
              {label}
            </Link>
          ))}

          <div className="pt-2 border-t border-ink-100 flex flex-col gap-2">
            {isAuth ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1">
                  <span className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold">
                    {user.avatar}
                  </span>
                  <span className="text-sm font-medium text-ink-700">{user.name}</span>
                </div>
                <button
                  onClick={() => { logout(); setMenuOpen(false) }}
                  className="w-full text-left px-3 py-2 rounded-md text-sm text-ink-600 hover:bg-ink-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-ink-600 hover:bg-ink-100">
                  Sign In
                </Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md bg-brand-500 text-white text-sm font-medium text-center">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
