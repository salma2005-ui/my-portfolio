import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/Navbar/NavBar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/projects/Projects'
import Contact from './components/Contact/Contact'
import ProjectPage from './components/projects/ProjectPage'

const Page = ({ children }) => (
  <main>
    <NavBar />
    {children}
  </main>
)

const App = () => (
  <Routes>
    <Route path="/" element={<Page><Hero /></Page>} />
    <Route path="/home" element={<Navigate to="/" replace />} />
    <Route path="/about" element={<Page><About /></Page>} />
    <Route path="/projects" element={<Page><Projects /></Page>} />
    <Route path="/contact" element={<Page><Contact /></Page>} />
    <Route path="/projects/:projectId" element={<ProjectPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default App