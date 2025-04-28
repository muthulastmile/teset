import { useCallback, useEffect, useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

const SIDEBAR_STORAGE_KEY = 'sidebar-collapsed';

export function useSidebar() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    return stored ? JSON.parse(stored) : false;
  });
  const [isOpen, setIsOpen] = useState(!isMobile);

  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggleCollapse = useCallback(() => {
    if (!isMobile) {
      setIsCollapsed((prev: unknown) => {
        const newState = !prev;
        localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(newState));
        return newState;
      });
    }
  }, [isMobile]);

  const toggleOpen = useCallback(() => {
    if (isMobile) {
      setIsOpen((prev) => !prev);
    }
  }, [isMobile]);

  return {
    isOpen,
    isCollapsed,
    isMobile,
    toggleOpen,
    toggleCollapse,
  };
}
