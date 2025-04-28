import { cn } from '@/lib/utils';
import { typography } from '@/lib/constants/typography';

export function ProfileHeader() {
  return (
    <div>
      <h1 className={cn(typography.heading.primary, "mb-2")}>Profile Settings</h1>
      <p className={typography.body.large}>
        Manage your personal information and account preferences
      </p>
    </div>
  );
}