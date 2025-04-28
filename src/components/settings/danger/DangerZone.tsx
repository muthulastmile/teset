import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { typography } from '@/lib/constants/typography';
import { DangerZoneHeader } from './DangerZoneHeader';
import { DeleteAccountDialog } from './DeleteAccountDialog';
import { DangerZoneActions } from './DangerZoneActions';

export function DangerZone() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section className="space-y-3 max-w-xl">
      <DangerZoneHeader />

      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
        <div className="space-y-2">
          <div>
            <h3 className="text-sm font-semibold text-red-700">
              Delete Account
            </h3>
            <p className="text-xs text-red-600">
              Once you delete your account, there is no going back. Please be
              certain.
            </p>
          </div>

          <DangerZoneActions onDelete={() => setIsDialogOpen(true)} />
        </div>
      </div>

      <DeleteAccountDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </section>
  );
}
