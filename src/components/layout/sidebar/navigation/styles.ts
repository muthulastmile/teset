import { cn } from '@/lib/utils';

interface ItemStylesProps {
  isActive: boolean;
  isCollapsed: boolean;
}

interface IconStylesProps {
  isCollapsed: boolean;
}

export const navStyles = cn(
  "flex-1 flex flex-col gap-1",
  "py-3 px-2.5"
);

export const itemStyles = ({ isActive, isCollapsed }: ItemStylesProps) => cn(
  // Base styles
  "w-full flex items-center gap-3",
  "px-2.5 py-2 rounded-md",
  
  // Text styles
  "text-[13px] font-medium tracking-wide",
  "text-white/70 hover:text-white",
  
  // Transitions
  "transition-all duration-200",
  
  // Background effects
  "hover:bg-white/10",
  isActive && "bg-white/15 text-white shadow-sm",
  
  // Layout
  isCollapsed ? "justify-center" : "justify-start"
);

export const iconStyles = ({ isCollapsed }: IconStylesProps) => cn(
  "flex-shrink-0",
  isCollapsed ? "w-5 h-5" : "w-[18px] h-[18px]"
);