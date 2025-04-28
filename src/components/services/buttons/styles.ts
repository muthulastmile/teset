import { cn } from '@/lib/utils';
import { colors } from '@/lib/constants/colors';

interface ButtonStylesProps {
  isDisabled: boolean;
}

export const buttonStyles = ({ isDisabled }: ButtonStylesProps) => cn(
  // Base styles
  "relative px-4 h-7",
  "rounded-xl overflow-hidden",
  "group inline-flex items-center",
  "ml-4 flex-shrink-0",
  
  // Modern gradient background
  `bg-gradient-to-r from-[${colors.button.from}] via-[${colors.button.via}] to-[${colors.button.to}]`,
  "bg-[length:200%_100%]",
  "bg-[position:100%]",
  
  // Text styles
  "text-white text-xs font-medium tracking-wide",
  
  // Transitions
  "transition-all duration-500",
  
  // Enhanced hover effects
  "hover:bg-[position:0%]",
  `hover:shadow-lg hover:shadow-[${colors.button.glow}]`,
  "hover:scale-[1.02]",
  "hover:-translate-y-0.5",
  
  // Focus styles
  `focus:outline-none focus:ring-2 focus:ring-[${colors.button.from}]/50 focus:ring-offset-1`,
  
  // Disabled state
  isDisabled && "opacity-50 cursor-not-allowed hover:transform-none",
  
  // Refined border treatment
  "border border-transparent",
  "hover:border-white/10"
);

export const shineEffectStyles = cn(
  "absolute inset-0",
  `bg-gradient-to-r from-transparent via-[${colors.button.shine}] to-transparent`,
  "translate-x-[-200%]",
  "group-hover:translate-x-[200%]",
  "transition-transform duration-1000",
  "pointer-events-none",
  "rounded-xl"
);

export const glowEffectStyles = cn(
  "absolute inset-0",
  "bg-gradient-to-t from-black/5 to-transparent",
  "opacity-0 group-hover:opacity-100",
  "transition-opacity duration-300",
  "pointer-events-none",
  "rounded-xl"
);