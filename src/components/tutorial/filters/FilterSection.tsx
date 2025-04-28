import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
// import { TutorialFilters } from '@/types/tutorial';
import { cn } from '@/lib/utils';

interface FilterSectionProps {
  title: string;
  filters: string[];
  selectedFilters: string[];
  onChange: (filters: string[]) => void;
}

export function FilterSection({
  title,
  filters,
  selectedFilters,
  onChange,
}: FilterSectionProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-[#37255b]">{title}</h3>
      <div className="space-y-2">
        {filters.map((filter) => (
          <div
            key={filter}
            className={cn(
              'flex items-center gap-2',
              'p-2 rounded-md',
              'transition-colors duration-200',
              'hover:bg-[#4120a9]/5'
            )}
          >
            <Checkbox
              id={filter}
              checked={selectedFilters.includes(filter)}
              onCheckedChange={(checked) => {
                onChange(
                  checked
                    ? [...selectedFilters, filter]
                    : selectedFilters.filter((f) => f !== filter)
                );
              }}
              className="data-[state=checked]:bg-[#4120a9] data-[state=checked]:border-[#4120a9]"
            />
            <Label
              htmlFor={filter}
              className="text-sm text-[#37255b]/70 cursor-pointer select-none"
            >
              {filter}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}
