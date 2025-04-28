import { TutorialFiltersNew } from '@/types/tutorial';
import { FilterSection } from './FilterSection';
import { cn } from '@/lib/utils';

interface FilterPanelProps {
  filters: TutorialFiltersNew;
  onChange: (filters: TutorialFiltersNew) => void;
}

const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
const categories = ['All', 'Visualization', 'Design', 'Modeling', 'Landscapes'];

export function FilterPanel({ filters, onChange }: FilterPanelProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-lg',
        'border border-[#d6d8ff]',
        'p-4',
        'space-y-6',
        'shadow-sm',
        'transition-shadow duration-200',
        'hover:shadow-md'
      )}
    >
      <FilterSection
        title="Difficulty Level"
        filters={difficulties}
        selectedFilters={filters.difficulties}
        onChange={(newDifficulties) =>
          onChange({ ...filters, difficulties: newDifficulties })
        }
      />

      <div className="h-px bg-[#d6d8ff]/50" />

      <FilterSection
        title="Categories"
        filters={categories}
        selectedFilters={filters.difficulties || []}
        onChange={(newCategories) =>
          onChange({ ...filters, difficulties: newCategories })
        }
      />
    </div>
  );
}
