import { cn } from '@/lib/utils';

interface AdStylesProps {
  isCollapsed: boolean;
}

export const adStyles = ({ isCollapsed }: AdStylesProps) => cn(
  "group px-2.5 py-3",
  "border-t border-b border-white/10",
  "hover:bg-white/5 transition-colors",
  "flex items-center gap-2",
  isCollapsed && "justify-center"
);

export const logoContainerStyles = cn(
  "w-7 h-7 rounded-full bg-white/10",
  "flex items-center justify-center",
  "group-hover:bg-white/20 transition-colors"
);

export const contentStyles = cn(
  "flex-1 min-w-0"
);