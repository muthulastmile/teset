import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from "@/lib/styles/buttons";
import { ReactNode } from "react";

interface PricingButtonProps {
  text: string | ReactNode;
  onClick?: () => void;
  loading?: boolean;
  isRecommended?: boolean;
  className?: string;
}

export function PricingButton({
  text,
  onClick,
  loading,
  // isRecommended,
  className,
}: PricingButtonProps) {
  return (
    <Button
      className={cn(
        gradientButtonStyles.base,
        gradientButtonStyles.primary,
        className
      )}
      disabled={loading}
      onClick={onClick}
    >
      <span className="relative z-10 font-medium tracking-wide">{text}</span>

      {/* Premium shine effect */}
      <div className={shineEffect} />

      {/* Subtle glow effect */}
      <div className={glowEffect} />
    </Button>
  );
}
