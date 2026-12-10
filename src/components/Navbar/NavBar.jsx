import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './NavBar.css'

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <NavLink className="nav-logo" to="/" aria-label="Salma Saad home" onClick={closeMenu}>
        <span>SS</span>
      </NavLink>

      <button
        className="nav-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={menuOpen ? 'nav-menu nav-menu-open' : 'nav-menu'} aria-label="Main navigation">
        <NavLink to="/" onClick={closeMenu} end>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
      </nav>

      <NavLink className="nav-connect" to="/contact" onClick={closeMenu}>Let's talk</NavLink>
    </header>
  )
}

export default NavBar