import { cn } from '@/lib/utils';

interface SectionStylesProps {
  isCollapsed: boolean;
}

export const sectionStyles = ({ isCollapsed }: SectionStylesProps) => cn(
  // Base styles
  "w-full group",
  "flex items-center gap-3",
  "px-4 py-2.5",
  "transition-colors duration-200",
  "hover:bg-white/10",
  
  // Layout adjustments
  isCollapsed && "justify-center px-2",
  
  // Border treatment
  "border-t border-white/10"
);

export const iconContainerStyles = cn(
  "w-7 h-7 rounded-lg",
  "flex items-center justify-center",
  "bg-white/10",
  "transition-colors duration-200",
  "group-hover:bg-white/15"
);

export const contentStyles = cn(
  "flex-1 min-w-0",
  "flex flex-col"
);