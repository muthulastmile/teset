import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";

interface SidebarStylesProps {
  isCollapsed: boolean;
  isMobile: boolean;
  isOpen: boolean;
}

interface SlidingSidebarStylesProps {
  isVisible: boolean;
}

// Main sidebar styles
export const sidebarStyles = ({
  isCollapsed,
}: // isMobile,
// isOpen,
SidebarStylesProps) =>
  cn(
    // Base styles
    "fixed left-0 top-0 bottom-0",
    "bg-[#4120a9]",
    "z-30",
    styles.sidebar.container,

    // Width styles
    isCollapsed ? "w-[60px]" : "w-[240px]",

    // Mobile styles
    // isMobile && !isOpen && "-translate-x-full",
    "translate-x-0",

    // Visual effects
    "shadow-[5px_0_30px_rgba(65,32,169,0.1)]",
    "backdrop-blur-sm",
    "border-r border-white/10",

    // Transitions
    "transition-all duration-300 ease-in-out"
  );

// Sliding sidebar specific styles
export const slidingSidebarStyles = ({
  isVisible,
}: SlidingSidebarStylesProps) =>
  cn(
    // Base styles
    "fixed left-0 top-0 bottom-0",
    "w-[240px]",
    "bg-[#4120a9]",
    "z-50",
    styles.sidebar.container,

    // Transform and visibility
    "transform transition-all duration-300 ease-out",
    isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0",

    // Visual effects
    "shadow-[5px_0_30px_rgba(65,32,169,0.1)]",
    "backdrop-blur-sm",
    "border-r border-white/10"
  );

// Hover trigger styles
export const triggerStyles = cn(
  "fixed left-0 top-0 bottom-0",
  "w-3",
  "z-50",
  "bg-transparent",
  "transition-opacity duration-300",
  "hover:bg-white/[0.02]"
);

// Content container styles
export const sidebarContentStyles = cn(
  "flex flex-col h-full",
  "py-4",
  styles.sidebar.content
);

// Navigation section styles
export const navSectionStyles = cn("flex-1", "px-3", "space-y-1");

// Footer section styles
export const footerStyles = cn(
  "mt-auto",
  "px-3 py-4",
  "border-t border-white/10"
);

// Overlay styles for mobile
export const overlayStyles = cn(
  "fixed inset-0",
  "bg-black/20",
  "z-40",
  "backdrop-blur-sm"
  // 'md:hidden'
);
