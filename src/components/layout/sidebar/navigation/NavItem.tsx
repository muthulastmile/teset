import { LucideIcon } from 'lucide-react';
// import { cn } from '@/lib/utils';
import { itemStyles, iconStyles } from './styles';

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

export function NavItem({
  icon: Icon,
  label,
  isActive,
  isCollapsed,
  onClick,
}: NavItemProps) {
  return (
    <button onClick={onClick} className={itemStyles({ isActive, isCollapsed })}>
      <Icon className={iconStyles({ isCollapsed })} />
      {!isCollapsed && <span>{label}</span>}
    </button>
  );
}
