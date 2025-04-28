import { AlertDialogAction, AlertDialogCancel } from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';

interface DialogFooterProps {
  onDelete: () => void;
  isValid: boolean;
}

export function DialogFooter({ onDelete, isValid }: DialogFooterProps) {
  return (
    <div className="flex justify-end gap-2 sm:gap-0 mt-6">
      <AlertDialogCancel className={cn(
        "mt-0 bg-white",
        "border border-gray-300",
        "text-gray-700 hover:text-gray-800",
        "hover:bg-gray-50"
      )}>
        Cancel
      </AlertDialogCancel>
      <AlertDialogAction
        onClick={onDelete}
        disabled={!isValid}
        className={cn(
          "bg-red-600 hover:bg-red-700",
          "text-white font-medium",
          "transition-colors duration-200",
          "focus:ring-2 focus:ring-red-500 focus:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        Delete Account
      </AlertDialogAction>
    </div>
  );
}