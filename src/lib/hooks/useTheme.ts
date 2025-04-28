import { useState, useCallback } from 'react';

export function useTheme() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  return {
    isDark,
    toggleTheme,
  };
}