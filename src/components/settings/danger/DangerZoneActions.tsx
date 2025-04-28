import { Button } from '@/components/ui/button';

interface DangerZoneActionsProps {
  onDelete: () => void;
}

export function DangerZoneActions({ onDelete }: DangerZoneActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="ghost"
        size="sm"
        className="border-red-300 text-red-600 hover:bg-red-50"
        onClick={() => (window.location.href = '/api/download-data')}
      >
        Download Account Data
      </Button>

      <Button variant="ghost" size="sm" onClick={onDelete}>
        Delete Account
      </Button>
    </div>
  );
}
