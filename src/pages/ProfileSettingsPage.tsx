import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { BillingSection } from '@/components/settings/billing/BillingSection';
import { DangerZone } from '@/components/settings/danger/DangerZone';
import { cn } from '@/lib/utils';
import { typography } from '@/lib/constants/typography';
import PrivateRouteLayout from '@/components/auth/PrivateRouteLayout';

export function ProfileSettingsPage() {
  return (
    <PrivateRouteLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Settings', href: '/settings' },
            { label: 'Profile', href: '/settings/profile' },
          ]}
        />

        <div className="space-y-12">
          <header>
            <h1 className={cn(typography.heading.primary, 'mb-2')}>
              Account Settings
            </h1>
            <p className={typography.body.large}>
              Manage your billing information and account preferences
            </p>
          </header>

          <BillingSection />

          <div className="h-px bg-[#d6d8ff]" />

          <DangerZone />
        </div>
      </div>
    </PrivateRouteLayout>
  );
}
