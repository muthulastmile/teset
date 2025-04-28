import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface DeleteAccountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteAccountDialog({
  open,
  onOpenChange,
}: DeleteAccountDialogProps) {
  const [password, setPassword] = useState('');

  const handleDelete = async () => {
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md bg-white p-6">
        <AlertDialogHeader>
          <div className="flex items-center gap-2 text-red-600 mb-4">
            <AlertTriangle className="h-5 w-5" />
            <AlertDialogTitle className="text-red-600">
              Delete Account
            </AlertDialogTitle>
          </div>
          <AlertDialogDescription asChild>
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  This action cannot be undone. This will permanently delete
                  your account and remove your data from our servers.
                </p>
                <div className="bg-red-50 border-l-4 border-red-600 p-4">
                  <p className="text-sm text-red-600">
                    You will have 14 days to reactivate your account before it
                    is permanently deleted.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700 block"
                >
                  Please enter your password to confirm:
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={cn(
                    'w-full bg-white',
                    'border border-gray-300',
                    'focus:ring-2 focus:ring-red-500 focus:border-red-500',
                    'placeholder:text-gray-400'
                  )}
                  placeholder="Enter your password"
                />
              </div>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2 sm:gap-0 mt-6">
          <AlertDialogCancel
            className={cn(
              'mt-0 bg-white',
              'border border-gray-300',
              'text-gray-700 hover:text-gray-800',
              'hover:bg-gray-50'
            )}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className={cn(
              'bg-red-600 hover:bg-red-700',
              'text-white font-medium',
              'transition-colors duration-200',
              'focus:ring-2 focus:ring-red-500 focus:ring-offset-2'
            )}
          >
            Delete Account
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
