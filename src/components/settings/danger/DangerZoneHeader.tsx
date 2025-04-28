import { typography } from '@/lib/constants/typography';
import { cn } from '@/lib/utils';

export function DangerZoneHeader() {
  return (
    <div>
      <h2 className={cn(typography.heading.secondary, "mb-1")}>
        Danger Zone
      </h2>
      <p className="text-sm text-[#37255b]/70">
        Irreversible and destructive actions
      </p>
    </div>
  );
}