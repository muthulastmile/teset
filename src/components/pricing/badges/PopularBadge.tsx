import { cn } from '@/lib/utils';
import { badgeStyles } from './styles';

export function PopularBadge() {
  return (
    <div className={badgeStyles.container}>
      <div className={cn(
        badgeStyles.base,
        "bg-emerald-500 text-white"
      )}>
        ★ MOST POPULAR
      </div>
    </div>
  );
}