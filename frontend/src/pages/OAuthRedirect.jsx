import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function OAuthRedirect() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { completeOAuthRedirect } = useAuth()
  const [message, setMessage] = useState('Completing Google sign-in...')

  useEffect(() => {
    const token = searchParams.get('token')
    const error = searchParams.get('error')

    if (error) {
      setMessage('Google sign-in failed. Please try again.')
      return
    }

    if (!token) {
      setMessage('No Google token was returned from the backend.')
      return
    }

    let active = true

    const finishOAuth = async () => {
      try {
        await completeOAuthRedirect(token)
        if (active) {
          navigate('/', { replace: true })
        }
      } catch (oauthError) {
        if (active) {
          setMessage(oauthError.message || 'Unable to complete Google sign-in.')
        }
      }
    }

    finishOAuth()

    return () => {
      active = false
    }
  }, [completeOAuthRedirect, navigate, searchParams])

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-ink-50 dark:bg-dark-base flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-dark-elevated border border-ink-200 dark:border-white/10 rounded-2xl shadow-sm px-8 py-10 text-center">
        <span className="w-11 h-11 rounded-xl bg-brand-500 flex items-center justify-center text-white font-display font-bold text-base mb-4 mx-auto select-none">
          UP
        </span>
        <h1 className="font-display text-2xl text-ink-900 dark:text-text-primary mb-2">Google Authentication</h1>
        <p className="text-sm text-ink-500 dark:text-text-secondary">{message}</p>
      </div>
    </div>
  )
}