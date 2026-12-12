import { projectLinks } from '../data/links.js';
import './ProjectCard.css';

// Displays a project card and links it only when a real destination exists.
export default function ProjectCard({ project }) {
  const projectLink = projectLinks[project.id];

  return (
    <article className="project-card">
      <div className="project-card-heading">
        <h3 className="project-name">
          {projectLink ? (
            <a href={projectLink.href}>{project.name}</a>
          ) : (
            project.name
          )}
        </h3>
        {project.status && (
          <span
            className={`project-status${project.status === 'Completed' ? ' project-status--completed' : ''}`}
          >
            {project.status}
          </span>
        )}
      </div>
      <p className="project-description">{project.description}</p>
    </article>
  );
}
