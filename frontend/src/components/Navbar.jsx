import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const NAV_LINKS = [
  { label: 'Home',    to: '/' },
  { label: 'Blogs',   to: '/blogs' },
  { label: 'Profile', to: '/profile' },
]

export default function Navbar() {
  const { isAuth, user, login, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-dark-elevated/95 border-b border-ink-200 dark:border-white/10 shadow-sm backdrop-blur">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-md bg-brand-500 flex items-center justify-center text-white font-display font-bold text-sm select-none">
            UP
          </span>
          <span className="font-display font-semibold text-ink-900 dark:text-text-primary text-lg leading-none">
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
                  ? 'text-brand-600 dark:text-brandDark bg-brand-50 dark:bg-brandDark-dim'
                  : 'text-ink-600 dark:text-text-secondary hover:text-ink-900 dark:hover:text-text-primary hover:bg-ink-100 dark:hover:bg-white/5'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth actions — desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 rounded-md border border-ink-300 dark:border-white/20 text-ink-700 dark:text-text-secondary hover:text-ink-900 dark:hover:text-text-primary hover:bg-ink-100 dark:hover:bg-white/5 transition-colors"
          >
            {isDark ? (
              <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25M12 18.75V21M3 12h2.25M18.75 12H21M5.636 5.636l1.591 1.591M16.773 16.773l1.591 1.591M5.636 18.364l1.591-1.591M16.773 7.227l1.591-1.591M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3c.12 0 .24 0 .35.01a7.5 7.5 0 109.43 9.43c.01.11.01.23.01.35z" />
              </svg>
            )}
          </button>
          {isAuth ? (
            <>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold select-none">
                  {user.avatar}
                </span>
                <span className="text-sm font-medium text-ink-700 dark:text-text-secondary">{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="px-4 py-1.5 rounded-md border border-ink-300 dark:border-white/20 text-sm text-ink-600 dark:text-text-secondary hover:border-ink-400 dark:hover:border-white/35 hover:text-ink-800 dark:hover:text-text-primary transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-4 py-1.5 rounded-md text-sm text-ink-600 dark:text-text-secondary hover:text-ink-900 dark:hover:text-text-primary border border-transparent hover:border-ink-200 dark:hover:border-white/20 transition-colors"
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
          className="md:hidden p-2 rounded-md text-ink-600 dark:text-text-secondary hover:bg-ink-100 dark:hover:bg-white/5"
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
        <div className="md:hidden border-t border-ink-100 dark:border-white/10 bg-white dark:bg-dark-elevated px-4 pb-4 pt-2 space-y-1">
          <button
            type="button"
            onClick={toggleTheme}
            className="mb-2 w-full text-left px-3 py-2 rounded-md text-sm text-ink-700 dark:text-text-secondary border border-ink-200 dark:border-white/20 hover:bg-ink-100 dark:hover:bg-white/5 transition-colors"
          >
            Switch to {isDark ? 'Light' : 'Dark'} mode
          </button>
          {isAuth && NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                pathname === to
                  ? 'text-brand-600 dark:text-brandDark bg-brand-50 dark:bg-brandDark-dim'
                  : 'text-ink-600 dark:text-text-secondary hover:bg-ink-100 dark:hover:bg-white/5'
              }`}
            >
              {label}
            </Link>
          ))}

          <div className="pt-2 border-t border-ink-100 dark:border-white/10 flex flex-col gap-2">
            {isAuth ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1">
                  <span className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold">
                    {user.avatar}
                  </span>
                  <span className="text-sm font-medium text-ink-700 dark:text-text-secondary">{user.name}</span>
                </div>
                <button
                  onClick={() => { logout(); setMenuOpen(false) }}
                  className="w-full text-left px-3 py-2 rounded-md text-sm text-ink-600 dark:text-text-secondary hover:bg-ink-100 dark:hover:bg-white/5"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-ink-600 dark:text-text-secondary hover:bg-ink-100 dark:hover:bg-white/5">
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
