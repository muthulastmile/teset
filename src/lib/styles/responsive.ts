import { cn } from '@/lib/utils';

// Responsive container styles
export const containerStyles = {
  base: cn(
    // Base padding and max-width
    "px-4 md:px-6 lg:px-8",
    "mx-auto max-w-7xl",
    "w-full"
  ),
  
  // Fluid padding based on viewport
  fluid: cn(
    "px-[clamp(1rem,5vw,2rem)]",
    "mx-auto",
    "w-full"
  ),
};

// Grid layouts
export const gridStyles = {
  // Responsive card grid
  cards: cn(
    "grid gap-4 sm:gap-6",
    "grid-cols-1",
    "sm:grid-cols-2",
    "lg:grid-cols-3",
    "xl:grid-cols-4"
  ),
  
  // Feature grid
  features: cn(
    "grid gap-6 md:gap-8",
    "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
  ),
};

// Touch-friendly styles
export const touchStyles = {
  button: cn(
    "min-h-[44px]", // Minimum touch target size
    "min-w-[44px]",
    "md:min-h-[36px]", // Smaller on desktop
    "md:min-w-[36px]"
  ),
  
  link: cn(
    "p-2 md:p-1", // Larger hit area on mobile
    "rounded-md",
    "-m-2 md:-m-1" // Negative margin to maintain layout
  ),
};

// Responsive typography
export const textStyles = {
  h1: cn(
    "text-2xl md:text-3xl lg:text-4xl",
    "font-bold",
    "tracking-tight"
  ),
  
  h2: cn(
    "text-xl md:text-2xl lg:text-3xl",
    "font-semibold",
    "tracking-tight"
  ),
  
  body: cn(
    "text-sm md:text-base",
    "leading-relaxed"
  ),
};

// Animation durations
export const durations = {
  fast: "duration-200",
  medium: "duration-300",
  slow: "duration-500",
};

// Transition properties
export const transitions = {
  smooth: "transition-all ease-in-out",
  bounce: "transition-all ease-in-out hover:scale-105 active:scale-95",
};