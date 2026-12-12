import { useContext } from 'react';
import { ThemeContext } from '../theme/ThemeProvider.jsx';

// Returns the shared theme state and throws when used outside its provider.
export function useTheme() {
  const themeContext = useContext(ThemeContext);

  if (themeContext === null) {
    throw new Error('useTheme must be used inside ThemeProvider.');
  }

  return themeContext;
}
