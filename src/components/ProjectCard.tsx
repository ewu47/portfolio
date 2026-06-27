import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link to={`/projects/${project.slug}`} className="project-card project-card--link">
      <h3>
        {project.title}
        {project.award && <span className="award-badge">{project.award}</span>}
        {project.status && <span className="status-badge">{project.status}</span>}
      </h3>
      <p>{project.description}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <span className="project-card-hint">View details →</span>
    </Link>
  )
}
