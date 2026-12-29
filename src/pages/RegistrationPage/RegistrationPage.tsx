import AuthFieldIcon from '../../components/AuthFieldIcon'
import './RegistrationPage.css'

interface RegistrationPageProps {
  onBackToLogin: () => void
  onContinueToLocation: () => void
}

function RegistrationPage({
  onBackToLogin,
  onContinueToLocation,
}: RegistrationPageProps) {
  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onContinueToLocation()
  }

  return (
    <main className="account-setup">
      <section className="setup-card registration-card">
        <form onSubmit={handleRegister}>
          <h3>Create New Account</h3>

          <label className="setup-input">
            <span className="setup-field-icon"><AuthFieldIcon name="user" /></span>
            <input type="text" placeholder="Full Name" required />
          </label>
          <label className="setup-input">
            <span className="setup-field-icon"><AuthFieldIcon name="email" /></span>
            <input type="email" placeholder="Email Address" required />
          </label>
          <label className="setup-input">
            <span className="setup-field-icon"><AuthFieldIcon name="phone" /></span>
            <input type="tel" placeholder="Mobile Number" required />
          </label>
          <label className="setup-input">
            <span className="setup-field-icon"><AuthFieldIcon name="lock" /></span>
            <input type="password" placeholder="Password" required />
          </label>
          <label className="setup-input">
            <span className="setup-field-icon"><AuthFieldIcon name="lock" /></span>
            <input type="password" placeholder="Confirm Password" required />
          </label>

          <button type="submit" className="setup-button">Register</button>
          <button type="button" className="back-button" onClick={onBackToLogin}>
            Already have an account? Login
          </button>
        </form>
      </section>
    </main>
  )
}

export default RegistrationPage
