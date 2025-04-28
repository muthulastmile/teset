import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { HoverTrigger } from './HoverTrigger';
import { SidebarContent } from './SidebarContent';
import { useSidebarHover } from '@/hooks/useSidebarHover';
import { slidingSidebarStyles } from './styles';

export function SlidingSidebar() {
  const location = useLocation();
  const { isVisible, showSidebar, hideSidebar, isTouchDevice } =
    useSidebarHover();
  const sidebarRef = useRef<HTMLElement>(null);

  // Don't render sidebar on auth pages
  if (location.pathname === '/signin' || location.pathname === '/signup') {
    return null;
  }

  return (
    <>
      <HoverTrigger onHover={showSidebar} isTouchDevice={isTouchDevice} />

      <aside
        ref={sidebarRef}
        className={slidingSidebarStyles({ isVisible })}
        onMouseLeave={hideSidebar}
        role="navigation"
        aria-label="Main navigation"
        aria-hidden={!isVisible}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
