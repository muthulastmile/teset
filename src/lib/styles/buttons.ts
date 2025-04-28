import { cn } from "@/lib/utils";

export const gradientButtonStyles = {
  base: cn(
    // Base styles
    "relative overflow-hidden",
    "group inline-flex items-center justify-center",
    "rounded-[4px]",

    // Text styles
    "text-white text-sm font-medium tracking-wide",

    // Border treatment
    "border border-white/10",
    "hover:border-white/20",

    // Enhanced transitions
    "transition-all duration-500 ease-out",

    // Hover effects
    "hover:scale-[1.02] active:scale-[0.98]",
    "hover:-translate-y-0.5",

    // Focus styles
    "focus:outline-none focus:ring-2 focus:ring-offset-2",
    "focus:ring-[#FF8138]/50",

    // Initial animation
    "animate-slide-down"
  ),

  primary: cn(
    // Enhanced gradient background
    "bg-gradient-to-r from-[#FF7043] via-[#FF8138] to-[#FF9800]",
    "!hover:from-[#FF8A65] !hover:via-[#FF9852] !hover:to-[#FFA726]",
    "bg-[length:200%_100%]",
    "bg-[position:100%]",
    "hover:bg-[position:0%]",

    // Enhanced shadow effects
    "shadow-lg shadow-orange-500/20",
    "hover:shadow-xl hover:shadow-orange-500/30",
    "transition-shadow duration-500"
  ),
  danger: cn(
    // Enhanced gradient background
    "bg-gradient-to-r from-[#e63b07] via-[#f33b23] to-[#f33f1f]",
    "hover:from-[#f35f32] hover:via-[#f76156] hover:to-[#f35b35]",
    "bg-[length:130%_100%]",
    "bg-[position:100%]",
    "hover:bg-[position:0%]",

    // Enhanced shadow effects
    "shadow-lg shadow-orange-500/20",
    "hover:shadow-xl hover:shadow-orange-500/30",
    "transition-shadow duration-500"
  ),
};

export const shineEffect = cn(
  "absolute inset-0",
  "bg-gradient-to-r from-transparent via-white/20 to-transparent",
  "-skew-x-30",
  "translate-x-[-200%]",
  "group-hover:translate-x-[200%]",
  "transition-transform duration-1000 ease-out",
  "pointer-events-none",
  "rounded-[4px]"
);

export const glowEffect = cn(
  "absolute inset-0",
  "bg-gradient-to-t from-black/10 to-transparent",
  "opacity-0",
  "group-hover:opacity-100",
  "transition-opacity duration-300 ease-out",
  "pointer-events-none",
  "rounded-[4px]"
);

export const pulseEffect = cn(
  "absolute inset-0",
  "bg-white/20",
  "scale-[2]",
  "opacity-0",
  "animate-pulse-ring",
  "pointer-events-none",
  "rounded-[4px]"
);
