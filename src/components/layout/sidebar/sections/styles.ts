import { cn } from '@/lib/utils';

interface SectionStylesProps {
  isCollapsed: boolean;
}

export const sectionStyles = ({ isCollapsed }: SectionStylesProps) => cn(
  // Base styles
  "group px-4 py-3.5",
  "border-t border-white/10",
  
  // Hover effects
  "hover:bg-white/5 transition-colors",
  
  // Layout
  "flex items-center gap-3",
  isCollapsed && "justify-center"
);

export const iconContainerStyles = cn(
  "w-8 h-8 rounded-full bg-white/10",
  "flex items-center justify-center",
  "group-hover:bg-white/15 transition-colors"
);

export const contentStyles = cn(
  "flex-1 min-w-0 flex flex-col gap-1"
);

export const titleStyles = cn(
  "text-[14px] font-medium tracking-wide text-white"
);

export const subtitleStyles = cn(
  "text-[12px] text-white/70 font-medium tracking-wide truncate"
);