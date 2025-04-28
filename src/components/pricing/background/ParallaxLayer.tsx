import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ParallaxLayerProps {
  children: ReactNode;
}

export function ParallaxLayer({ children }: ParallaxLayerProps) {
  return (
    <div className={cn(
      "absolute inset-0",
      "transform translate-x-[var(--move-x)] translate-y-[var(--move-y)]",
      "transition-transform duration-1000 ease-out"
    )}>
      {children}
    </div>
  );
}