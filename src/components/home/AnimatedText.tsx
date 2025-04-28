import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className }: AnimatedTextProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <span
      className={cn(
        "inline-block",
        "transform transition-all duration-700 ease-out",
        isVisible 
          ? "translate-x-0 opacity-100" 
          : "-translate-x-8 opacity-0",
        className
      )}
    >
      {text}
    </span>
  );
}