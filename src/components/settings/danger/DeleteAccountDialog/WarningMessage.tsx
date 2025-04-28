import { AlertTriangle } from 'lucide-react';
import { AlertDialogTitle } from '@/components/ui/alert-dialog';

export function WarningMessage() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-red-600 mb-4">
        <AlertTriangle className="h-5 w-5" />
        <AlertDialogTitle className="text-red-600">Delete Account</AlertDialogTitle>
      </div>
      <p className="text-sm text-gray-600">
        This action cannot be undone. This will permanently delete your
        account and remove your data from our servers.
      </p>
      <div className="bg-red-50 border-l-4 border-red-600 p-4">
        <p className="text-sm text-red-600">
          You will have 14 days to reactivate your account before it is
          permanently deleted.
        </p>
      </div>
    </div>
  );
}