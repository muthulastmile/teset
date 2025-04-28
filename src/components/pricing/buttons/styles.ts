import { cn } from '@/lib/utils';

interface ButtonStylesProps {
  isRecommended?: boolean;
}

export const buttonStyles = ({ isRecommended }: ButtonStylesProps) =>
  cn(
    // Base styles
    'relative w-full overflow-hidden',
    'group flex items-center justify-center',
    'px-6 py-3',

    // Text styles
    'text-white text-sm',

    // Background styles
    isRecommended
      ? [
          'bg-gradient-to-r from-[#FF8138] via-[#FF9852] to-[#FFB938]',
          'bg-[length:200%_100%]',
          'bg-[position:100%]',
          'hover:bg-[position:0%]',
          'shadow-lg shadow-orange-500/20',
          'hover:shadow-orange-500/30',
        ]
      : [
          'bg-gradient-to-r from-[#4120a9] via-[#37255b] to-[#4120a9]',
          'bg-[length:200%_100%]',
          'bg-[position:100%]',
          'hover:bg-[position:0%]',
          'shadow-lg shadow-[#4120a9]/20',
          'hover:shadow-[#4120a9]/30',
        ],

    // Interactive effects
    'transition-all duration-500',
    'hover:scale-[1.02]',
    'hover:-translate-y-0.5',
    'active:scale-95',

    // Focus styles
    'focus:outline-none focus:ring-2',
    isRecommended ? 'focus:ring-[#FF8138]/50' : 'focus:ring-[#4120a9]/50',
    'focus:ring-offset-2'
  );

export const shineEffectStyles = cn(
  'absolute inset-0',
  'bg-gradient-to-r from-transparent via-white/10 to-transparent',
  '-skew-x-30',
  'translate-x-[-150%]',
  'group-hover:translate-x-[150%]',
  'transition-transform duration-1000 ease-out',
  'pointer-events-none'
);

export const glowEffectStyles = cn(
  'absolute inset-0',
  'bg-gradient-to-t from-black/5 to-transparent',
  'opacity-0',
  'group-hover:opacity-100',
  'transition-opacity duration-300',
  'pointer-events-none'
);

export const pulseEffectStyles = cn(
  'absolute inset-0',
  'bg-white/20',
  'scale-[2]',
  'opacity-0',
  'animate-pulse-ring',
  'pointer-events-none'
);
