import { useCallback, useEffect, useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

export function useSidebar() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  // Update isOpen based on mobile state
  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggle = useCallback(() => {
    if (isMobile) {
      setIsOpen(prev => !prev);
    } else {
      setIsCollapsed(prev => !prev);
    }
  }, [isMobile]);

  return {
    isOpen,
    isCollapsed,
    isMobile,
    toggle,
  };
}