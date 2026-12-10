import './Skills.css'

const skills = [
  { name: 'HTML', short: 'HTML', level: 'Advanced', color: '#e34f26', description: 'Semantic, accessible, and SEO-friendly markup.' },
  { name: 'CSS', short: 'CSS', level: 'Advanced', color: '#1572b6', description: 'Responsive layouts, animations, Flexbox, and Grid.' },
  { name: 'JavaScript', short: 'JS', level: 'Advanced', color: '#f7df1e', description: 'Modern JavaScript, DOM APIs, and asynchronous code.' },
  { name: 'React', short: 'RE', level: 'Advanced', color: '#61dafb', description: 'Reusable components, hooks, state, and routing.' },
  { name: 'Tailwind CSS', short: 'TW', level: 'Intermediate', color: '#38bdf8', description: 'Utility-first interfaces with consistent design systems.' },
  { name: 'TypeScript', short: 'TS', level: 'Intermediate', color: '#3178c6', description: 'Typed components, interfaces, and safer application code.' },
  { name: 'Next.js', short: 'NX', level: 'Learning', color: '#f4f4f5', description: 'Routing, server components, and full-stack React applications.' },
]

const Skills = () => {
  return (
    <main className="skills-page" id="skills">
      <section className="skills-hero">
        <div>
          <p className="skills-eyebrow">My toolkit</p>
          <h1>Skills &amp; technologies</h1>
          <p className="skills-intro">
            I build accessible, responsive, and polished digital experiences using modern front-end technologies.
          </p>
        </div>
        <div className="skills-count">
          <strong>{skills.length}</strong>
          <span>technologies</span>
        </div>
      </section>

      <section className="skills-grid" aria-label="Technical skills">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.name} style={{ '--skill-color': skill.color }}>
            <div className="skill-card-top">
              <span className="skill-badge" aria-hidden="true">{skill.short}</span>
              <span className="skill-level">{skill.level}</span>
            </div>
            <h2>{skill.name}</h2>
            <p>{skill.description}</p>
            <div className="skill-bar" aria-label={`${skill.name}: ${skill.level}`}>
              <span />
            </div>
          </article>
        ))}
      </section>

      <a className="skills-cta" href="#projects" onClick={(event) => {
        event.preventDefault()
        window.location.href = '/#projects'
      }}>
        Explore my projects <span>↗</span>
      </a>
    </main>
  )
}

export default Skills
