import { useState } from 'react'
import AuthFieldIcon from '../../components/AuthFieldIcon'
import './LoginPage.css'

interface LoginPageProps {
  onContinueToLocation: () => void
  onCreateAccount: () => void
}

function LoginPage({
  onContinueToLocation,
  onCreateAccount,
}: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onContinueToLocation()
  }

  return (
    <main className="login-card">
      <h1>Authorized User Login</h1>

      <form onSubmit={handleLogin}>
        <div className="login-input">
          <span className="input-icon"><AuthFieldIcon name="user" /></span>
          <input type="text" placeholder="Username / Email" required />
        </div>

        <div className="login-input">
          <span className="input-icon"><AuthFieldIcon name="lock" /></span>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            required
          />
          <button
            type="button"
            className="eye-button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
          >
            {showPassword ? 'Hide' : '◉'}
          </button>
        </div>

        <div className="login-options">
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember Me
          </label>
          <a href="#forgot-password">Forgot Password?</a>
        </div>

        <button type="submit" className="login-button">
          Login <span>→</span>
        </button>

        <button type="button" className="auth-switch" onClick={onCreateAccount}>
          New user? <strong>Create Account</strong>
        </button>
      </form>
    </main>
  )
}

export default LoginPage
