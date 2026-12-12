import LinkButtons from './components/LinkButtons.jsx';
import ProfileHeader from './components/ProfileHeader.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import SectionNavigation from './components/SectionNavigation.jsx';
import SkillsList from './components/SkillsList.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useTheme } from './hooks/useTheme.js';
import './App.css';

// Composes the profile, link buttons, and theme controls.
export default function App() {
  const { theme } = useTheme();

  return (
    <main className="app-shell" data-theme={theme}>
      <div className="app-content">
        <SectionNavigation />
        <div className="toolbar">
          <ThemeToggle />
        </div>
        <ProfileHeader />
        <SkillsList />
        <LinkButtons />
        <ProjectsSection />
      </div>
    </main>
  );
}
