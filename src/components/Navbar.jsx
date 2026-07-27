import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">S+</span>
          <span className="brand-name">SmartLogix</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            HOME
          </NavLink>
          <NavLink to="/test-packages" className={({ isActive }) => isActive ? 'active' : ''}>
            TEST PACKAGES
          </NavLink>
        </nav>

        <div className="nav-cta">
          <button className="btn btn-primary btn-sm">Book Appointment</button>
        </div>
      </div>
    </header>
  )
}
