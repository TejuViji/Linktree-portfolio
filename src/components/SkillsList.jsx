import { skills } from '../data/profile.js';
import './SkillsList.css';

// Displays the skills from the original Linktree portfolio.
export default function SkillsList() {
  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <h2 className="section-title" id="skills-title">
        My Skills
      </h2>
      <ul className="skills-list">
        {skills.map(renderSkill)}
      </ul>
    </section>
  );
}

// Converts one skill into a labeled list item.
function renderSkill(skill) {
  return <li key={skill}>{skill}</li>;
}
