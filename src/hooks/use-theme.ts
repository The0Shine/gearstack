/**
 * Custom hook for theme management
 * Extends next-themes with additional functionality
 */

'use client';

import { useTheme as useNextTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export interface UseThemeReturn {
  theme: string | undefined;
  setTheme: (theme: string) => void;
  resolvedTheme: string | undefined;
  themes: string[];
  systemTheme: string | undefined;
  isDark: boolean;
  isLight: boolean;
  isSystem: boolean;
  toggleTheme: () => void;
  setLightTheme: () => void;
  setDarkTheme: () => void;
  setSystemTheme: () => void;
  mounted: boolean;
}

/**
 * Enhanced theme hook with additional utilities
 */
export function useTheme(): UseThemeReturn {
  const {
    theme,
    setTheme,
    resolvedTheme,
    themes,
    systemTheme,
  } = useNextTheme();

  const [mounted, setMounted] = useState(false);

  // Ensure theme is mounted on client side
  useEffect(() => {
    setMounted(true);
  }, []);

  // Computed theme states
  const isDark = resolvedTheme === 'dark';
  const isLight = resolvedTheme === 'light';
  const isSystem = theme === 'system';

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = () => {
    if (theme === 'system') {
      // If system theme, switch to opposite of current resolved theme
      setTheme(isDark ? 'light' : 'dark');
    } else {
      // Toggle between light and dark
      setTheme(isDark ? 'light' : 'dark');
    }
  };

  /**
   * Set light theme
   */
  const setLightTheme = () => {
    setTheme('light');
  };

  /**
   * Set dark theme
   */
  const setDarkTheme = () => {
    setTheme('dark');
  };

  /**
   * Set system theme
   */
  const setSystemTheme = () => {
    setTheme('system');
  };

  return {
    theme,
    setTheme,
    resolvedTheme,
    themes,
    systemTheme,
    isDark,
    isLight,
    isSystem,
    toggleTheme,
    setLightTheme,
    setDarkTheme,
    setSystemTheme,
    mounted,
  };
}
