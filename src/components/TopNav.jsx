import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/saved', label: 'Saved' },
  { path: '/digest', label: 'Digest' },
  { path: '/settings', label: 'Settings' },
  { path: '/jt/proof', label: 'Proof' },
  { path: '/jt/07-test', label: 'Test' },
  { path: '/jt/08-ship', label: 'Ship' },
]

export default function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const getLinkClass = (item) => {
    const isActive = location.pathname === item.path
    return `app-nav__link${isActive ? ' app-nav__link--active' : ''}`
  }

  return (
    <nav className="app-nav">
      <NavLink to="/" className="app-nav__logo">
        Job Notification Tracker
      </NavLink>

      <button
        type="button"
        className="app-nav__hamburger"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`app-nav__links${menuOpen ? ' app-nav__links--open' : ''}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={getLinkClass(item)}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
