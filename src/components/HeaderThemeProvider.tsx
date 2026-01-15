'use client';

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

export interface HeaderTheme {
  // Gradient colors for the header background when not scrolled
  gradientFrom: string | null;
  gradientTo: string | null;
  // Whether to use light text (for dark backgrounds) or dark text (for light backgrounds)
  useLightText: boolean;
  // Whether the page has a hero section that blends with header
  hasHeroBlend: boolean;
}

const defaultTheme: HeaderTheme = {
  gradientFrom: null,
  gradientTo: null,
  useLightText: true,
  hasHeroBlend: false,
};

interface HeaderThemeContextValue {
  theme: HeaderTheme;
  setTheme: (theme: Partial<HeaderTheme>) => void;
  resetTheme: () => void;
}

const HeaderThemeContext = createContext<HeaderThemeContextValue>({
  theme: defaultTheme,
  setTheme: () => {},
  resetTheme: () => {},
});

export function HeaderThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<HeaderTheme>(defaultTheme);

  const setTheme = useCallback((newTheme: Partial<HeaderTheme>) => {
    setThemeState((prev) => ({ ...prev, ...newTheme }));
  }, []);

  const resetTheme = useCallback(() => {
    setThemeState(defaultTheme);
  }, []);

  return (
    <HeaderThemeContext.Provider value={{ theme, setTheme, resetTheme }}>
      {children}
    </HeaderThemeContext.Provider>
  );
}

export function useHeaderTheme() {
  return useContext(HeaderThemeContext);
}

// Utility function to determine if a color is light or dark
// Returns true if the color is dark (should use light text)
export function isColorDark(hexColor: string): boolean {
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Parse RGB values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Calculate relative luminance using sRGB formula
  // Using the formula: 0.299*R + 0.587*G + 0.114*B
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // If luminance is less than 0.5, the color is dark
  return luminance < 0.5;
}

// Utility to get contrasting text color
export function getContrastColor(hexColor: string): 'light' | 'dark' {
  return isColorDark(hexColor) ? 'light' : 'dark';
}
