import { useEffect, useRef } from 'react';
import { BackgroundPattern } from './BackgroundPattern';
import { FloatingShapes } from './FloatingShapes';
import { ParallaxLayer } from './ParallaxLayer';
import { cn } from '@/lib/utils';

export function PricingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const { width, height } = containerRef.current.getBoundingClientRect();
      
      const moveX = (clientX - width / 2) * 0.02;
      const moveY = (clientY - height / 2) * 0.02;
      
      containerRef.current.style.setProperty('--move-x', `${moveX}px`);
      containerRef.current.style.setProperty('--move-y', `${moveY}px`);
    };

    document.addEventListener('mousemove', handleParallax);
    return () => document.removeEventListener('mousemove', handleParallax);
  }, []);

  return (
    <div 
      ref={containerRef}
      className={cn(
        "fixed inset-0 -z-10 overflow-hidden",
        "bg-gradient-to-br from-[#f8faff] via-white to-[#f0f4ff]"
      )}
    >
      <BackgroundPattern />
      <ParallaxLayer>
        <FloatingShapes />
      </ParallaxLayer>
    </div>
  );
}