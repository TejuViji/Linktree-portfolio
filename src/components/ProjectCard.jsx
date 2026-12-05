import { projectLink } from '../data/links.js';
import './ProjectCard.css';

// Displays the legacy project title, status, and description.
export default function ProjectCard() {
  return (
    <section className="project-section" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">
        Projects
      </h2>
      <article className="project-card">
        <div className="project-card-heading">
          <h3 className="project-name">
            <a href={projectLink.href}>{projectLink.label}</a>
          </h3>
          <span className="project-status">In progress</span>
        </div>
        <p className="project-description">
          A biology educational website with interactive simulations.
        </p>
      </article>
    </section>
  );
}
