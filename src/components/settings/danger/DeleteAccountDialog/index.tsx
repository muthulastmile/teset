import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
} from '@/components/ui/alert-dialog';
import { WarningMessage } from './WarningMessage';
import { ConfirmationInput } from './ConfirmationInput';
import { DialogFooter } from './DialogFooter';

interface DeleteAccountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteAccountDialog({
  open,
  onOpenChange,
}: DeleteAccountDialogProps) {
  const [confirmation, setConfirmation] = useState('');
  const isValid = confirmation.toLowerCase() === 'delete';

  const handleDelete = async () => {
    if (!isValid) return;
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md bg-white p-6">
        <AlertDialogHeader>
          <AlertDialogDescription asChild>
            <div className="space-y-6">
              <WarningMessage />
              <ConfirmationInput
                value={confirmation}
                onChange={setConfirmation}
              />
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <DialogFooter onDelete={handleDelete} isValid={isValid} />
      </AlertDialogContent>
    </AlertDialog>
  );
}
