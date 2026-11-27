
import { useState } from 'react'
import './App.css'
import Login from './Login'
import Admissions from './Admissions'
import Volunteering from './Volunteering'

function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [admin, setAdmin] = useState(null)
  const [showAdmissions, setShowAdmissions] = useState(false)
  const [showVolunteering, setShowVolunteering] = useState(false)

  const handleLogin = (adminData) => {
    setAdmin(adminData)
    setShowLogin(false)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken')
    sessionStorage.removeItem('adminName')
    setAdmin(null)
    setShowAdmissions(false)
    setShowVolunteering(false)
  }

  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onLogin={handleLogin}
      />
    )
  }

  if (showAdmissions) {
    return <Admissions onBack={() => setShowAdmissions(false)} />
  }

  if (showVolunteering) {
    return (
      <Volunteering onBack={() => setShowVolunteering(false)} />
    )
  }

  if (admin) {
    return (
      <div className="app">
        <header className="navbar">
          <div className="brand">
            <span className="brand-icon">M</span>
            <span>MAATRAM ADMIN</span>
          </div>
          <button className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <main className="modules-section">
          <div className="section-heading">
            <p className="eyebrow">ADMIN DASHBOARD</p>
            <h2>Welcome, {admin.name}!</h2>
            <p>Manage the MAATRAM Student Lifecycle Platform.</p>
          </div>

          <div className="module-grid">
            <div className="module-card">
              <span className="module-icon">01</span>
              <h3>Admissions</h3>
              <p>Manage student admission information.</p>
              <button onClick={() => setShowAdmissions(true)}>
                Open Admissions →
              </button>
            </div>

            <div className="module-card">
              <span className="module-icon">02</span>
              <h3>Volunteering</h3>
              <p>Manage all eight volunteering activities.</p>
              <button onClick={() => setShowVolunteering(true)}>
                Open Volunteering →
              </button>
            </div>

            <div className="module-card">
              <span className="module-icon">03</span>
              <h3>Event History</h3>
              <p>Track student Sangamam attendance.</p>
              <p>Coming soon</p>
            </div>

            <div className="module-card">
              <span className="module-icon">04</span>
              <h3>Alumni Tracker</h3>
              <p>Manage alumni details and career journeys.</p>
              <p>Coming soon</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">M</span>
          <span>MAATRAM</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#modules">Modules</a>
          <a href="#about">About</a>
        </nav>

        <button className="login-btn" onClick={() => setShowLogin(true)}>
          Admin Login
        </button>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="hero-content">
            <p className="eyebrow">STUDENT LIFECYCLE PLATFORM</p>
            <h1>
              One Platform.<br />
              <span>Every Student Journey.</span>
            </h1>
            <p className="hero-description">
              A smarter way to manage admissions, student activities,
              alumni connections and academic documents.
            </p>
            <a href="#modules" className="primary-btn">
              Explore Platform →
            </a>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <span>Welcome to</span>
              <h2>MAATRAM</h2>
              <p>Transforming Student Experiences</p>
              <div className="visual-line"></div>
              <span className="visual-tag">
                Learn. Grow. Transform.
              </span>
            </div>
          </div>
        </section>

        <section className="modules-section" id="modules">
          <div className="section-heading">
            <p className="eyebrow">OUR PLATFORM</p>
            <h2>Everything in One Place</h2>
            <p>Essential modules to simplify the student lifecycle.</p>
          </div>

          <div className="module-grid">
            <div className="module-card">
              <span className="module-icon">01</span>
              <h3>Admissions</h3>
              <p>Manage student applications and admission progress.</p>
              <button onClick={() => setShowAdmissions(true)}>
                Explore →
              </button>
            </div>

            <div className="module-card">
              <span className="module-icon">02</span>
              <h3>Event History</h3>
              <p>Track student Sangamam attendance.</p>
            </div>

            <div className="module-card">
              <span className="module-icon">03</span>
              <h3>Alumni Tracker</h3>
              <p>Connect with alumni and follow their journeys.</p>
            </div>

            <div className="module-card">
              <span className="module-icon">04</span>
              <h3>Smart Uploads</h3>
              <p>Organise student documents securely.</p>
            </div>

            <div className="module-card">
              <span className="module-icon">05</span>
              <h3>Volunteering Management</h3>
              <p>Manage student and alumni volunteering activities.</p>
              <button onClick={() => setShowVolunteering(true)}>
                Explore →
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer id="about">
        <p>© 2026 MAATRAM | Student Lifecycle Platform</p>
      </footer>
    </div>
  )
}

export default App
