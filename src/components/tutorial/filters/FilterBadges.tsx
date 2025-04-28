import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterBadgesProps {
  filters: string[];
  onRemove: (filter: string) => void;
  onClear: () => void;
}

export function FilterBadges({ filters, onRemove, onClear }: FilterBadgesProps) {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onRemove(filter)}
          className={cn(
            "flex items-center gap-1.5",
            "px-2 py-1 rounded-md",
            "bg-[#4120a9]/10 text-[#4120a9]",
            "text-xs font-medium",
            "transition-colors duration-200",
            "hover:bg-[#4120a9]/20"
          )}
        >
          {filter}
          <X className="w-3 h-3" />
        </button>
      ))}
      
      <button
        onClick={onClear}
        className="text-xs text-[#4120a9] hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}