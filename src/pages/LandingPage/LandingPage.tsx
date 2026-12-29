import './LandingPage.css'

interface LandingPageProps {
  onLogin: () => void
  onRegister: () => void
}

function LandingPage({ onLogin, onRegister }: LandingPageProps) {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="logo">
          RISK CAST <span>AI</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <button type="button" onClick={onLogin}>Login</button>
          <button type="button" onClick={onRegister}>Register</button>
        </div>
      </nav>

      <main className="hero" id="home">
        <div className="hero-content">
          <h1>RISK CAST <span>AI</span></h1>

          <h2>
            Landslide &amp; Flood Risk
            <br />
            Intelligence
          </h2>

          <p>
            AI-powered disaster monitoring, risk prediction
            and early warning system.
          </p>

          <div className="hero-buttons">
            <button className="get-started" onClick={onLogin}>Get Started</button>
            <button className="register-button" onClick={onRegister}>Register</button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default LandingPage
