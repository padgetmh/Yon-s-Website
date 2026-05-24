import { Link } from '@tanstack/react-router'

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">⚓</span>
          <div className="navbar-logo-text">
            <span className="navbar-brand">Tampa Bay Charters</span>
            <span className="navbar-tagline">Tampa, Florida</span>
          </div>
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Trips</Link>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
          <Link to="/" className="nav-cta">Book Now</Link>
        </div>
      </div>
    </nav>
  )
}
