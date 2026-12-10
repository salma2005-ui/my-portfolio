import { useState } from 'react'
import './NavBar.css'

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <a className="nav-logo" href="#home" aria-label="Salma Saad home" onClick={closeMenu}>
        <span>SS</span>
      </a>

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
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

      <a className="nav-connect" href="#contact" onClick={closeMenu}>Let's talk</a>
    </header>
  )
}

export default NavBar