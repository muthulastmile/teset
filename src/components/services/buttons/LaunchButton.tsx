import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonStyles, shineEffectStyles, glowEffectStyles } from './styles';

interface LaunchButtonProps {
  isDisabled: boolean;
}

export function LaunchButton({ isDisabled }: LaunchButtonProps) {
  return (
    <Button
      disabled={isDisabled}
      className={buttonStyles({ isDisabled })}
    >
      <span className="relative z-10 flex items-center gap-1.5">
        {isDisabled ? 'Coming Soon' : 'Launch App'}
        {!isDisabled && (
          <ArrowRight 
            className={cn(
              "w-3.5 h-3.5",
              "transition-all duration-300",
              "group-hover:translate-x-0.5",
              "group-hover:scale-110"
            )}
          />
        )}
      </span>
      
      {/* Enhanced shine effect */}
      <div className={shineEffectStyles} />
      
      {/* Subtle glow effect */}
      <div className={glowEffectStyles} />
    </Button>
  );
}