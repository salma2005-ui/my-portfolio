import { Link } from 'react-router-dom'
import './Resume.css'

const Resume = () => {
  const printResume = () => window.print()

  return (
    <main className="resume-page">
      <div className="resume-actions">
        <Link className="resume-back" to="/">← Back to portfolio</Link>
        <button type="button" onClick={printResume}>Download / Print résumé</button>
      </div>

      <article className="resume-document">
        <header className="resume-header">
          <div>
            <p>Frontend Developer</p>
            <h1>Salma Saad</h1>
          </div>
          <div className="resume-contact">
            <a href="mailto:salma.abdelhares.2005@gmail.com">salma.abdelhares.2005@gmail.com</a>
            <a href="https://linkedin.com/in/salma-saad-939aa0358" target="_blank" rel="noreferrer">LinkedIn</a>
            <span>Assiut, Egypt</span>
          </div>
        </header>

        <section>
          <h2>Profile</h2>
          <p>
            Frontend developer and Business Information Systems student at Assiut University.
            I create responsive, accessible, and user-focused web applications that connect strong
            business logic with modern interfaces.
          </p>
        </section>

        <section>
          <h2>Technical Skills</h2>
          <div className="resume-skills">
            {['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'TypeScript', 'Next.js', 'Git', 'Responsive Design'].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section>
          <h2>Projects</h2>
          <div className="resume-project">
            <h3>Beauty Store</h3>
            <p>Responsive e-commerce interface with product browsing and shopping interactions.</p>
          </div>
          <div className="resume-project">
            <h3>Real Estate Website</h3>
            <p>Property-focused platform with location search and property listings.</p>
          </div>
          <div className="resume-project">
            <h3>Frontend Portfolio Projects</h3>
            <p>Restaurant, landing page, education, and car-rental demos built with modern frontend tools.</p>
          </div>
        </section>

        <section>
          <h2>Education</h2>
          <div className="resume-education">
            <div>
              <h3>Business Information Systems</h3>
              <p>Assiut University</p>
            </div>
            <strong>Student</strong>
          </div>
        </section>
      </article>
    </main>
  )
}

export default Resume
