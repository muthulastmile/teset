import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LaunchButtonProps {
  isDisabled: boolean;
}

export function LaunchButton({ isDisabled }: LaunchButtonProps) {
  return (
    <Button
      disabled={isDisabled}
      className={cn(
        // Base styles
        "relative px-4 h-7",
        "rounded-lg overflow-hidden",
        "group inline-flex items-center",
        "ml-4 flex-shrink-0",
        
        // Background & gradient
        "bg-gradient-to-r from-[#4120a9] via-[#37255b] to-[#4120a9]",
        "bg-[length:200%_100%]",
        "bg-[position:100%]",
        
        // Text styles
        "text-white text-xs font-medium tracking-wide",
        
        // Transitions
        "transition-all duration-500",
        
        // Hover effects
        "hover:bg-[position:0%]",
        "hover:shadow-md hover:shadow-[#4120a9]/20",
        "hover:scale-[1.02]",
        "hover:-translate-y-0.5",
        
        // Focus styles
        "focus:outline-none focus:ring-2 focus:ring-[#4120a9]/50 focus:ring-offset-1",
        
        // Disabled state
        isDisabled && "opacity-50 cursor-not-allowed hover:transform-none"
      )}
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
      
      {/* Shine effect */}
      <div className={cn(
        "absolute inset-0",
        "bg-gradient-to-r from-transparent via-white/10 to-transparent",
        "translate-x-[-200%]",
        "group-hover:translate-x-[200%]",
        "transition-transform duration-1000",
        "pointer-events-none"
      )} />
    </Button>
  );
}