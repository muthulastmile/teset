import { cn } from '@/lib/utils';

export const badgeStyles = {
  container: cn(
    "absolute -top-3 left-4",
    "flex items-center gap-1"
  ),
  base: cn(
    "text-xs font-bold",
    "px-3 py-1",
    "rounded-full",
    "shadow-sm"
  )
} as const;