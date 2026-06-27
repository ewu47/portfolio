import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getProjectBySlug } from '../data/projects'
import '../App.css'

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="container project-page">
      <Link to="/#projects" className="back-link">
        ← Back to projects
      </Link>

      <header className="project-page-header">
        <h1>{project.title}</h1>
        <div className="project-page-badges">
          {project.award && <span className="award-badge">{project.award}</span>}
          {project.status && <span className="status-badge">{project.status}</span>}
        </div>
        <p className="project-page-description">{project.description}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="project-page-section">
        <h2>Overview</h2>
        <p>{project.deepDive.overview}</p>
      </section>

      <section className="project-page-section">
        <h2>Engineering Highlights</h2>
        <ul className="exp-bullets">
          {project.deepDive.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>

      <section className="project-page-section">
        <h2>Impact</h2>
        <p>{project.deepDive.impact}</p>
      </section>

      {project.deepDive.links.length > 0 && (
        <section className="project-page-section">
          <h2>Links</h2>
          <div className="project-page-links">
            {project.deepDive.links.map((projectLink) => (
              <a key={projectLink.href} href={projectLink.href} target="_blank" rel="noopener noreferrer">
                {projectLink.label} <span className="arrow">{' ↗'}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <footer className="footer">
        <p>
          Edward Wu &middot;{' '}
          <a href="mailto:emwu@uchicago.edu">emwu@uchicago.edu</a>
        </p>
      </footer>
    </main>
  )
}
