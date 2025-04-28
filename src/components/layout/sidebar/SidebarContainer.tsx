import { Logo } from './Logo';
import { UserProfile } from './sections/UserProfile';
import { Navigation } from './navigation/Navigation';
import { TutorialSection } from './tutorial/TutorialSection';
import { SidebarFooter } from './SidebarFooter';
import { sidebarStyles, overlayStyles, sidebarContentStyles } from './styles';

interface SidebarContainerProps {
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

export function SidebarContainer({
  isOpen,
  isCollapsed,
  isMobile,
  onClose,
}: // onToggleCollapse
SidebarContainerProps) {
  return (
    <>
      {isMobile && isOpen && (
        <div className={overlayStyles} onClick={onClose} />
      )}

      <aside
        className={sidebarStyles({ isCollapsed, isMobile, isOpen })}
        role="navigation"
        aria-label="Main navigation"
      >
        <Logo isCollapsed={isCollapsed} />
        <div className={sidebarContentStyles}>
          <UserProfile isCollapsed={isCollapsed} />
          <Navigation isCollapsed={isCollapsed} />
          <TutorialSection isCollapsed={isCollapsed} />
          <SidebarFooter isCollapsed={isCollapsed} />
        </div>
      </aside>
    </>
  );
}
