import { useEffect, useRef, useState } from 'react'

export default function AuthModal({ onAuthenticate, onClose }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const emailInput = useRef(null)

  useEffect(() => {
    emailInput.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    setIsSubmitting(true)

    try {
      await onAuthenticate({ mode, name, email, password })
      onClose()
    } catch (authenticationError) {
      setError(
        authenticationError instanceof Error
          ? authenticationError.message
          : String(authenticationError),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="auth-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="auth-title"
        aria-modal="true"
        className="auth-modal"
        role="dialog"
      >
        <button
          aria-label="Close sign-in dialog"
          className="auth-close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        <p className="eyebrow">KALAB Academy</p>
        <h2 id="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <p className="auth-description">
          Save practice results locally on this device.
        </p>

        <div aria-label="Account action" className="auth-mode-switch" role="group">
          <button
            aria-pressed={mode === 'login'}
            className={mode === 'login' ? 'is-selected' : ''}
            onClick={() => {
              setMode('login')
              setError('')
              setNotice('')
            }}
            type="button"
          >
            Login
          </button>
          <button
            aria-pressed={mode === 'signup'}
            className={mode === 'signup' ? 'is-selected' : ''}
            onClick={() => {
              setMode('signup')
              setError('')
              setNotice('')
            }}
            type="button"
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label>
              Student name
              <input
                autoComplete="name"
                onChange={(event) => setName(event.target.value)}
                required
                value={name}
              />
            </label>
          )}
          <label>
            Email
            <input
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              ref={emailInput}
              required
              type="email"
              value={email}
            />
          </label>
          <label>
            Password
            <input
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>
          <button className="auth-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Please wait…' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>

        <div aria-hidden="true" className="auth-divider"><span>or</span></div>
        <button
          className="google-signin-button"
          onClick={() =>
            setNotice('Google sign-in is not configured yet. Connect an auth provider to enable it.')
          }
          type="button"
        >
          <span aria-hidden="true" className="google-mark">G</span>
          Continue with Google
        </button>

        {error && <p className="auth-message is-error" role="alert">{error}</p>}
        {notice && <p className="auth-message" role="status">{notice}</p>}
        <p className="auth-local-note">
          Local-only sign-in for this browser; connect Firebase Auth or Supabase before production use.
        </p>
      </section>
    </div>
  )
}
