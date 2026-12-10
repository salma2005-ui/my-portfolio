import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './NavBar.css'

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const scrollToSection = (event, sectionId) => {
    event.preventDefault()
    setMenuOpen(false)

    if (window.location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
      return
    }

    window.history.pushState(null, '', `#${sectionId}`)
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  useEffect(() => {
    const sectionId = window.location.hash.slice(1)
    if (sectionId) {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      const sectionId = window.location.hash.slice(1)
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <header className="navbar">
      <a className="nav-logo" href="#home" aria-label="Salma Saad home" onClick={(event) => scrollToSection(event, 'home')}>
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
        <a href="#home" onClick={(event) => scrollToSection(event, 'home')}>Home</a>
        <a href="#about" onClick={(event) => scrollToSection(event, 'about')}>About</a>
        <a href="#projects" onClick={(event) => scrollToSection(event, 'projects')}>Projects</a>
        <a href="/skills" onClick={(event) => { event.preventDefault(); setMenuOpen(false); navigate('/skills') }}>Skills</a>
        <a href="#contact" onClick={(event) => scrollToSection(event, 'contact')}>Contact</a>
      </nav>

      <a className="nav-connect" href="#contact" onClick={(event) => scrollToSection(event, 'contact')}>
        Let's talk
      </a>
    </header>
  )
}

export default NavBar