import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buttonStyles, shineEffectStyles, glowEffectStyles } from "./styles";
import { Link } from "react-router-dom";

interface UpgradeButtonProps {
  className?: string;
}

export function UpgradeButton({ className }: UpgradeButtonProps) {
  return (
    <Button
      variant="secondary"
      size="sm"
      className={cn(buttonStyles, className)}
    >
      <span className="relative z-10 flex items-center gap-1.5">
        <Crown className="w-3.5 h-3.5" />
        <Link to={"/pricing"} className="font-medium">
          Upgrade to Pro
        </Link>
      </span>

      {/* Premium shine effect */}
      <div className={shineEffectStyles} />

      {/* Subtle glow effect */}
      <div className={glowEffectStyles} />
    </Button>
  );
}
