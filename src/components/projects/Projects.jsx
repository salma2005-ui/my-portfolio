import './Projects.css'
import cofeeImg from '../../assets/cofee.jpeg'
import education from '../../assets/education.jpeg'
import carrent from '../../assets/carrent.jpeg'
import real from '../../assets/real.jpeg'
import beauty from '../../assets/beauty.jpeg'
import platform from '../../assets/platform.jpeg'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Projects = () => {
  const myProjects = [
    { id: 1, title: 'Beauty Store', image: beauty, link: '/projects/project-1' },
    { id: 2, title: 'Real Estate Website', image: real, link: '/projects/project-2' },
    { id: 3, title: 'Coffee Website', image: cofeeImg, link: '/projects/project-3' },
    { id: 4, title: 'Landing Page', image: platform, link: '/projects/project-4' },
    { id: 5, title: 'Education Platform', image: education, link: '/projects/project-5' },
    { id: 6, title: 'Car Rental', image: carrent, link: '/projects/project-6' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="portfolio-section"
      id="projects"
    >
      <h2 className="section-title">My latest <span>work</span></h2>

      <div className="projects-grid">
        {myProjects.map((project) => (
          <Link key={project.id} to={project.link} className="project-card">
            <div className="image-wrapper">
              <img src={project.image} alt={project.title} />
              <div className="overlay"><span>View Project ↗</span></div>
            </div>
            <h3 className="project-name">{project.title}</h3>
          </Link>
        ))}
      </div>
    </motion.div>
  )
}

export default Projects