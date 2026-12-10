import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/Navbar/NavBar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/projects/Projects'
import Contact from './components/Contact/Contact'
import Skills from './components/Skills/Skills'
import ProjectPage from './components/projects/ProjectPage'
import Resume from './components/Resume/Resume'

const Portfolio = () => (
  <main>
    <NavBar />
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Contact />
  </main>
)

const App = () => (
  <Routes>
    <Route path="/" element={<Portfolio />} />
    <Route path="/skills" element={<><NavBar /><Skills /></>} />
    <Route path="/projects/:projectId" element={<ProjectPage />} />
    <Route path="/resume" element={<Resume />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default App