import { useState, useCallback, useEffect } from "react";
import { useMediaQuery } from "./useMediaQuery";

export function useSidebarHover() {
  const [isVisible, setIsVisible] = useState(false);
  const isTouchDevice = useMediaQuery("(hover: none)");

  // Show sidebar with delay to prevent accidental triggers
  const showSidebar = useCallback(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const hideSidebar = useCallback(() => {
    setIsVisible(false);
  }, []);

  // Handle escape key to close sidebar
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        hideSidebar();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [hideSidebar]);

  return {
    isVisible,
    showSidebar,
    hideSidebar,
    isTouchDevice,
  };
}
