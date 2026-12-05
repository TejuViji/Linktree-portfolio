import { FiMoon, FiSun } from 'react-icons/fi';
import './ThemeToggle.css';

// Renders the accessible control for switching color themes.
export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-pressed={isDark}
      onClick={onToggle}
    >
      <span className="theme-icon" aria-hidden="true">
        {isDark ? <FiSun /> : <FiMoon />}
      </span>
      <span>Dark mode</span>
    </button>
  );
}
