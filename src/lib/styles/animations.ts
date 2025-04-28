import { cn } from '@/lib/utils';

export const animationStyles = {
  // Fade animations
  fade: {
    enter: cn(
      "transition-opacity duration-300",
      "animate-in fade-in",
      "fill-mode-forwards"
    ),
    exit: cn(
      "transition-opacity duration-300",
      "animate-out fade-out",
      "fill-mode-forwards"
    ),
  },
  
  // Slide animations
  slide: {
    down: cn(
      "transition-all duration-300",
      "animate-in slide-in-from-top",
      "fill-mode-forwards"
    ),
    up: cn(
      "transition-all duration-300",
      "animate-in slide-in-from-bottom",
      "fill-mode-forwards"
    ),
  },
  
  // Scale animations
  scale: {
    enter: cn(
      "transition-all duration-300",
      "animate-in zoom-in-95",
      "fill-mode-forwards"
    ),
    exit: cn(
      "transition-all duration-300",
      "animate-out zoom-out-95",
      "fill-mode-forwards"
    ),
  },
  
  // Hover animations
  hover: {
    lift: "transition-transform duration-300 hover:-translate-y-1",
    grow: "transition-transform duration-300 hover:scale-105",
    glow: "transition-all duration-300 hover:shadow-lg hover:shadow-primary/10",
  },
};

// Performance optimized transform animations
export const transformStyles = {
  scale: "transform transition-transform",
  translate: "transform transition-transform",
  rotate: "transform transition-transform",
  skew: "transform transition-transform",
};