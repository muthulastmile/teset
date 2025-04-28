import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarHeaderProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function SidebarHeader({
  isCollapsed,
  onToggleCollapse,
}: SidebarHeaderProps) {
  return (
    <div
      className={cn(
        'h-16 px-3 flex items-center justify-between',
        'border-b border-[#d6d8ff]/10',
        isCollapsed ? 'justify-center' : 'px-4'
      )}
    >
      {!isCollapsed && (
        <span className="text-lg font-semibold text-white">Arch AI</span>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={onToggleCollapse}
        className={cn(
          'p-1.5 rounded-lg',
          'text-white/70 hover:text-white',
          'hover:bg-white/10',
          isCollapsed && 'rotate-180'
        )}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
    </div>
  );
}
