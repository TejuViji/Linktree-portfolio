import { createContext, useState } from 'react';

export const ThemeContext = createContext(null);

// Returns the theme opposite to the current one.
function getNextTheme(currentTheme) {
  return currentTheme === 'light' ? 'dark' : 'light';
}

// Provides session-only theme state to the application.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // Switches between the light and dark color palettes.
  function toggleTheme() {
    setTheme(getNextTheme);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
