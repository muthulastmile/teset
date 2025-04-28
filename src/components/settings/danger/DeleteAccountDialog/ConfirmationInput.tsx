import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface ConfirmationInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function ConfirmationInput({ value, onChange }: ConfirmationInputProps) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg space-y-3">
      <Label htmlFor="confirmation" className="text-sm font-medium text-gray-700 block">
        Please write 'delete' to confirm:
      </Label>
      <Input
        id="confirmation"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full bg-white",
          "border border-gray-300",
          "focus:ring-2 focus:ring-red-500 focus:border-red-500",
          "placeholder:text-gray-400"
        )}
        placeholder='Type "delete"'
      />
    </div>
  );
}