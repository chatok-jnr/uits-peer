import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Google "G" SVG icon — no external library needed
function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export default function Signup() {
  const { beginGoogleOAuth } = useAuth()
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGoogleSignup = async () => {
    setGoogleLoading(true)

    try {
      await beginGoogleOAuth()
    } catch (oauthError) {
      setError(oauthError.message || 'Unable to start Google sign-up.')
      setGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-ink-50 dark:bg-dark-base flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white dark:bg-dark-elevated border border-ink-200 dark:border-white/10 rounded-2xl shadow-sm px-8 py-10">

          {/* Brand mark */}
          <div className="flex flex-col items-center mb-8">
            <span className="w-11 h-11 rounded-xl bg-brand-500 flex items-center justify-center text-white font-display font-bold text-base mb-4 select-none">
              UP
            </span>
            <h1 className="font-display text-2xl text-ink-900 dark:text-text-primary">Create an Account</h1>
            <p className="text-sm text-ink-500 dark:text-text-secondary mt-1.5 text-center">
              Join UITS Peer and start sharing with your community.
            </p>
          </div>

          {/* Google button */}
          <button
            onClick={handleGoogleSignup}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-ink-300 dark:border-white/20 rounded-lg bg-white dark:bg-dark-surface text-ink-700 dark:text-text-secondary text-sm font-medium hover:bg-ink-50 dark:hover:bg-white/5 hover:border-ink-400 dark:hover:border-white/35 transition-colors"
          >
            <GoogleIcon />
            {googleLoading ? 'Redirecting to Google…' : 'Continue with Google'}
          </button>

          {error && (
            <p className="mt-4 text-xs text-rose-500 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-400/30 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-ink-200 dark:bg-white/15" />
            <span className="text-xs text-ink-400 dark:text-text-muted">safe &amp; secure</span>
            <div className="flex-1 h-px bg-ink-200 dark:bg-white/15" />
          </div>

          {/* Trust note */}
          <p className="text-xs text-ink-400 dark:text-text-muted text-center leading-relaxed">
            By signing up you agree to our{' '}
            <span className="text-brand-500 cursor-pointer hover:underline">Terms of Use</span>
            {' '}and{' '}
            <span className="text-brand-500 cursor-pointer hover:underline">Privacy Policy</span>.
          </p>
        </div>

        {/* Footer link */}
        <p className="text-center text-sm text-ink-500 dark:text-text-secondary mt-6">
          Already have an account?{' '}
          <Link to="/signin" className="text-brand-500 font-medium hover:text-brand-700 transition-colors">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  )
}
