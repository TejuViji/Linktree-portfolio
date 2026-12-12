import { projects } from '../data/profile.js';
import ProjectCard from './ProjectCard.jsx';
import './ProjectsSection.css';

// Renders all project cards from the project data.
export default function ProjectsSection() {
  return (
    <section
      className="project-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2 className="section-title" id="projects-title">
        Projects
      </h2>
      <div className="project-list">
        {projects.map(renderProject)}
      </div>
    </section>
  );
}

// Converts one project record into a card.
function renderProject(project) {
  return <ProjectCard key={project.id} project={project} />;
}
