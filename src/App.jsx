import { useState } from 'react';
import LinkButtons from './components/LinkButtons.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProfileName from './components/ProfileName.jsx';
import SkillsList from './components/SkillsList.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import './App.css';

// Composes the profile, link buttons, and session-only theme state.
export default function App() {
  const [theme, setTheme] = useState('light');
  const isDark = theme === 'dark';

  // Switches the page between the light and dark themes.
  function handleThemeToggle() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <main className="app-shell" data-theme={theme}>
      <div className="app-content">
        <div className="toolbar">
          <ThemeToggle isDark={isDark} onToggle={handleThemeToggle} />
        </div>
        <ProfileName />
        <SkillsList />
        <LinkButtons />
        <ProjectCard />
      </div>
    </main>
  );
}
