import { SidebarContainer } from './sidebar/SidebarContainer';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  isMobile: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, isCollapsed, isMobile, onClose }: SidebarProps) {
  return (
    <SidebarContainer
      isOpen={isOpen}
      isCollapsed={isCollapsed}
      isMobile={isMobile}
      onClose={onClose}
      onToggleCollapse={onClose}
    />
  );
}