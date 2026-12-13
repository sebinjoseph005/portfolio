import { type ReactNode, useEffect, useState } from 'react';
import { THEMES, ThemeContext, type ThemeId } from './themeConfig';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>('volt');
  const theme = THEMES[themeId];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-rgb', theme.accentRgb);
    root.style.setProperty('--accent-secondary', theme.secondary);
    root.style.setProperty('--bg-primary', theme.bgTint);
  }, [theme]);

  const cycleTheme = () => {
    setThemeId((prev) => (prev === 'volt' ? 'cobalt' : prev === 'cobalt' ? 'ember' : 'volt'));
  };

  return (
    <ThemeContext.Provider value={{ theme, themeId, setThemeId, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
