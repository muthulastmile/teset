import { LogOut } from 'lucide-react';
import { footerStyles } from './styles';

interface SidebarFooterProps {
  isCollapsed: boolean;
}

export function SidebarFooter({ isCollapsed }: SidebarFooterProps) {
  return (
    <div className={footerStyles}>
      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors">
        <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
        {!isCollapsed && 'Logout'}
      </button>
    </div>
  );
}
