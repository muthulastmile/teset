import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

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
  const button = (
    <Button
      variant="ghost"
      className={cn(
        'w-full gap-2',
        'text-[#d6d8ff]/70 hover:text-white',
        'hover:bg-white/10',
        isActive && 'bg-white/10 text-white',
        isCollapsed ? 'justify-center p-2' : 'justify-start px-3'
      )}
      onClick={onClick}
    >
      <Icon
        className={cn('flex-shrink-0', isCollapsed ? 'h-5 w-5' : 'h-4 w-4')}
      />
      {!isCollapsed && <span>{label}</span>}
    </Button>
  );

  return isCollapsed ? <Tooltip>{button}</Tooltip> : button;
}
