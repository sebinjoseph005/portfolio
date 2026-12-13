import { createContext, useContext } from 'react';

export type ThemeId = 'volt' | 'cobalt' | 'ember';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  label: string;
  accent: string;
  accentRgb: string;
  secondary: string;
  bgTint: string;
}

export const THEMES: Record<ThemeId, ThemePalette> = {
  volt: {
    id: 'volt',
    name: 'Volt Carbon',
    label: 'VOLT',
    accent: '#d2ff4d',
    accentRgb: '210, 255, 77',
    secondary: '#5b8def',
    bgTint: '#07080a',
  },
  cobalt: {
    id: 'cobalt',
    name: 'Hyper Cobalt',
    label: 'COBALT',
    accent: '#60a5fa',
    accentRgb: '96, 165, 250',
    secondary: '#38bdf8',
    bgTint: '#06080e',
  },
  ember: {
    id: 'ember',
    name: 'Solar Ember',
    label: 'EMBER',
    accent: '#ff7b3d',
    accentRgb: '255, 123, 61',
    secondary: '#fbbf24',
    bgTint: '#0a0706',
  },
};

export interface ThemeContextValue {
  theme: ThemePalette;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  cycleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
