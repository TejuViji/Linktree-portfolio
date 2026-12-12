import './SectionNavigation.css';

// Renders colorful anchor links to each page section.
export default function SectionNavigation() {
  return (
    <header className="section-header">
      <nav className="section-navigation" aria-label="Section navigation">
        <a href="#profile">Profile</a>
        <a href="#skills">Skills</a>
        <a href="#links">Links</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  );
}
