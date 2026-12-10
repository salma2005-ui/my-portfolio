import './Projects.css'
import cofeeImg from '../../assets/cofee.jpeg'
import education from '../../assets/education.jpeg'
import carrent from '../../assets/carrent.jpeg'
import real from '../../assets/real.jpeg'
import beauty from '../../assets/beauty.jpeg'
import platform from '../../assets/platform.jpeg'
import { motion } from 'framer-motion'

const Projects = () => {
  const myProjects = [
    {
      id: 1,
      title: 'Beauty Store',
      image: beauty,
      link: 'https://github.com/salma2005-ui/beauty-store',
    },
    {
      id: 2,
      title: 'Real Estate Website',
      image: real,
      link: 'https://github.com/salma2005-ui/Real-Estate-website',
    },
    {
      id: 3,
      title: 'Coffee Website',
      image: cofeeImg,
      link: 'https://github.com/salma2005-ui/coffe-web',
    },
    {
      id: 4,
      title: 'Landing Page',
      image: platform,
      link: 'https://github.com/salma2005-ui/landing-page-task',
    },
    {
      id: 5,
      title: 'Education Platform',
      image: education,
      link: 'https://github.com/salma2005-ui',
    },
    {
      id: 6,
      title: 'Car Rental',
      image: carrent,
      link: 'https://github.com/salma2005-ui',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="portfolio-section"
    >
      <h2 className="section-title">My latest <span>work</span></h2>

      <div className="projects-grid">
        {myProjects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <div className="image-wrapper">
              <img src={project.image} alt={project.title} />
              <div className="overlay">
                <span>View Project ↗</span>
              </div>
            </div>
            <h3 className="project-name">{project.title}</h3>
          </a>
        ))}
      </div>
    </motion.div>
  )
}

export default Projects