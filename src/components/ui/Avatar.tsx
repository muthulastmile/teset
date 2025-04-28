import { cn } from '@/lib/utils';
import { User } from 'lucide-react';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
} as const;

export function Avatar({ src, alt, size = 'md', className }: AvatarProps) {
  return (
    <div className={cn(
      "relative rounded-full overflow-hidden bg-[#d6d8ff] flex items-center justify-center",
      sizeClasses[size],
      className
    )}>
      {src ? (
        <img
          src={src}
          alt={alt || "Profile picture"}
          className="w-full h-full object-cover"
        />
      ) : (
        <User className="w-1/2 h-1/2 text-[#4120a9]" />
      )}
    </div>
  );
}