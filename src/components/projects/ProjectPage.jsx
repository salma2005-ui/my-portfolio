import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import beauty from '../../assets/beauty.jpeg'
import real from '../../assets/real.jpeg'
import cofee from '../../assets/cofee.jpeg'
import platform from '../../assets/platform.jpeg'
import education from '../../assets/education.jpeg'
import carrent from '../../assets/carrent.jpeg'
import './ProjectPage.css'
import NavBar from '../Navbar/NavBar'

const projects = {
  'project-1': { title: 'Beauty Store', category: 'E-commerce', image: beauty, accent: '#ec4899' },
  'project-2': { title: 'Real Estate', category: 'Property finder', image: real, accent: '#8b5cf6' },
  'project-3': { title: 'Coffee Website', category: 'Restaurant', image: cofee, accent: '#d97706' },
  'project-4': { title: 'Landing Page', category: 'SaaS', image: platform, accent: '#2563eb' },
  'project-5': { title: 'Education Platform', category: 'Online learning', image: education, accent: '#10b981' },
  'project-6': { title: 'Car Rental', category: 'Booking', image: carrent, accent: '#f97316' },
}

const ProjectPage = () => {
  const { projectId } = useParams()
  const project = projects[projectId]
  const [cartCount, setCartCount] = useState(0)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('')

  if (!project) {
    return <main className="demo-missing"><h1>Project not found</h1><Link to="/">Back to portfolio</Link></main>
  }

  const renderDemo = () => {
    if (projectId === 'project-1') return (
      <section className="demo beauty-demo">
        <nav><strong>LUMÉ</strong><span>Shop&nbsp;&nbsp; Collections&nbsp;&nbsp; About</span><button onClick={() => setCartCount(cartCount + 1)}>Bag ({cartCount})</button></nav>
        <div className="beauty-hero"><div><p>NEW COLLECTION</p><h2>Beauty in every shade.</h2><button onClick={() => setCartCount(cartCount + 1)}>Shop collection</button></div><img src={project.image} alt="Beauty products" /></div>
        <div className="product-row"><article><b>Silk Lip Tint</b><span>$18</span><button onClick={() => setCartCount(cartCount + 1)}>Add</button></article><article><b>Soft Glow Cream</b><span>$32</span><button onClick={() => setCartCount(cartCount + 1)}>Add</button></article><article><b>Velvet Palette</b><span>$24</span><button onClick={() => setCartCount(cartCount + 1)}>Add</button></article></div>
      </section>
    )
    if (projectId === 'project-2') return (
      <section className="demo real-demo">
        <nav><strong>Haven.</strong><span>Buy&nbsp;&nbsp; Rent&nbsp;&nbsp; Sell</span><button>List property</button></nav>
        <div className="search-panel"><h2>Find a place you'll love</h2><div><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="City or neighborhood" /><button onClick={() => setSelected(query || 'Cairo')}>Search</button></div>{selected && <p>Showing homes near <strong>{selected}</strong></p>}</div>
        <div className="property-row"><article><img src={project.image} alt="Modern home" /><b>Modern Garden Villa</b><span>5 bedrooms · Cairo</span><strong>$420,000</strong></article><article><div className="property-placeholder">24</div><b>Downtown Apartment</b><span>2 bedrooms · Giza</span><strong>$185,000</strong></article></div>
      </section>
    )
    if (projectId === 'project-3') return (
      <section className="demo coffee-demo">
        <nav><strong>Daily Brew</strong><span>Menu&nbsp;&nbsp; Story&nbsp;&nbsp; Locations</span><button onClick={() => setCartCount(cartCount + 1)}>Order ({cartCount})</button></nav>
        <div className="coffee-hero"><img src={project.image} alt="Coffee" /><div><p>ROASTED WITH CARE</p><h2>Your daily ritual.</h2><button onClick={() => setCartCount(cartCount + 1)}>Order a latte</button></div></div>
        <div className="product-row"><article><b>Flat White</b><span>$4.50</span><button onClick={() => setCartCount(cartCount + 1)}>Add</button></article><article><b>Honey Latte</b><span>$5.00</span><button onClick={() => setCartCount(cartCount + 1)}>Add</button></article><article><b>Cold Brew</b><span>$4.75</span><button onClick={() => setCartCount(cartCount + 1)}>Add</button></article></div>
      </section>
    )
    if (projectId === 'project-4') return (
      <section className="demo saas-demo">
        <nav><strong>orbit</strong><span>Product&nbsp;&nbsp; Solutions&nbsp;&nbsp; Pricing</span><button onClick={() => setSelected(selected ? '' : 'Thanks! Your workspace is ready.')}>Start free</button></nav>
        <div className="saas-hero"><p>WORK SMARTER</p><h2>One workspace.<br />Every team.</h2><p>Plan projects, share ideas, and move work forward.</p><button onClick={() => setSelected('Thanks! Your workspace is ready.')}>Get started free</button>{selected && <b className="success">{selected}</b>}</div>
        <div className="saas-cards"><article>01<strong>Plan</strong></article><article>02<strong>Collaborate</strong></article><article>03<strong>Launch</strong></article></div>
      </section>
    )
    if (projectId === 'project-5') return (
      <section className="demo education-demo">
        <nav><strong>Learnly</strong><span>Courses&nbsp;&nbsp; Instructors&nbsp;&nbsp; Pricing</span><button onClick={() => setSelected('Welcome to your learning dashboard')}>My learning</button></nav>
        <div className="course-layout"><div><p>ONLINE LEARNING</p><h2>Build skills that shape tomorrow.</h2><button onClick={() => setSelected('Course added to your learning list')}>Explore courses</button>{selected && <b className="success">{selected}</b>}</div><div className="course-card"><img src={project.image} alt="Learning course" /><b>Frontend Development</b><span>12 lessons · 6h 40m</span><button onClick={() => setSelected('You enrolled successfully')}>Enroll now</button></div></div>
      </section>
    )
    return (
      <section className="demo rental-demo">
        <nav><strong>DRIVE</strong><span>Cars&nbsp;&nbsp; Locations&nbsp;&nbsp; Offers</span><button>Sign in</button></nav>
        <div className="rental-booking"><div><p>PREMIUM CAR RENTAL</p><h2>Where will you go next?</h2></div><form onSubmit={(e) => { e.preventDefault(); setSelected('Your car is reserved') }}><input required placeholder="Pick-up location" /><input required type="date" /><button type="submit">Search cars</button></form>{selected && <p className="success">{selected}</p>}</div>
        <div className="car-row"><article><img src={project.image} alt="Car" /><b>Luxury SUV</b><span>Automatic · 5 seats</span><strong>$95/day</strong></article><article><div className="car-placeholder">GT</div><b>Sports Coupe</b><span>Automatic · 2 seats</span><strong>$140/day</strong></article></div>
      </section>
    )
  }

  return (
    <main className="project-page" style={{ '--project-accent': project.accent }}>
      <NavBar />
      <header className="project-page-header"><Link className="back-link" to="/projects">← Back to projects</Link><div><span>{project.category}</span><h1>{project.title}</h1></div></header>
      <div className="demo-browser"><div className="browser-bar"><i /><i /><i /><span>{project.title.toLowerCase().replaceAll(' ', '-')}.demo</span></div>{renderDemo()}</div>
    </main>
  )
}

export default ProjectPage
