import { cn } from '@/lib/utils';
import { gradientButtonStyles, shineEffect, glowEffect } from '@/lib/styles/buttons';

export const buttonStyles = cn(
  gradientButtonStyles.base,
  gradientButtonStyles.primary,
  "w-full h-9"
);

export const shineEffectStyles = shineEffect;
export const glowEffectStyles = glowEffect;