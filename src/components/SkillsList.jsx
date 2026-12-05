import './SkillsList.css';

// Renders the skills listed in the legacy page.
export default function SkillsList() {
  return (
    <section className="skills-section" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">
        My Skills
      </h2>
      <ul className="skills-list">
        <li>Python</li>
        <li>Flask</li>
        <li>HTML</li>
        <li>AI-development experiences</li>
      </ul>
    </section>
  );
}
