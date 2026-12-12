import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../hooks/useTheme.js';
import './ThemeToggle.css';

// Renders the accessible control for switching color themes.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <span className="theme-icon" aria-hidden="true">
        {isDark ? <FiSun /> : <FiMoon />}
      </span>
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}
