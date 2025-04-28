import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { shineEffect, glowEffect } from '@/lib/styles/buttons';
import { Spin } from 'antd';

interface CardButtonProps {
  text: string;
  loading: boolean;
  onClick: () => void;
  isRecommended?: boolean;
  className: string;
}

export function CardButton({
  text,
  loading,
  onClick,
  className,
}: CardButtonProps) {
  return (
    <Button className={cn(className, 'w-full h-11')} onClick={onClick}>
      <span className="relative z-10 font-medium tracking-wide">
        {loading ? <Spin /> : text}
      </span>

      {/* Premium shine effect */}
      <div className={shineEffect} />

      {/* Subtle glow effect */}
      <div className={glowEffect} />
    </Button>
  );
}
