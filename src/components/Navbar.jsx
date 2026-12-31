
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'The Diary', path: '/' },
  { label: 'The Garage', path: '/garage' },
  { label: 'The Lab', path: '/lab' },
  { label: 'The Dimension', path: '/dimension' },
  { label: 'The Arcade', path: '/arcade' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        NY<span>.</span>
      </NavLink>

      <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-right">
        <span className="status-dot" />
        <span className="status-text">CURIOUSLY ONLINE</span>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  )
}
