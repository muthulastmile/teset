import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { TutorialFiltersNew } from '@/types/tutorial';

interface TutorialFiltersProps {
  filters: TutorialFiltersNew;
  onChange: (filters: TutorialFiltersNew) => void;
}

export function TutorialFilters({ filters, onChange }: TutorialFiltersProps) {
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-semibold text-[#37255b]">Difficulty Level</h3>
        <div className="space-y-2">
          {difficulties.map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={level}
                checked={filters.difficulties.includes(level)}
                onCheckedChange={(checked) => {
                  onChange({
                    ...filters,
                    difficulties: checked
                      ? [...filters.difficulties, level]
                      : filters.difficulties.filter((d) => d !== level),
                  });
                }}
              />
              <Label htmlFor={level} className="text-sm text-[#37255b]/70">
                {level}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-[#37255b]">Show Only</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="popular"
              checked={filters.popular}
              onCheckedChange={(checked) =>
                onChange({ ...filters, popular: checked as boolean })
              }
            />
            <Label htmlFor="popular" className="text-sm text-[#37255b]/70">
              Most Popular
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="latest"
              checked={filters.latest}
              onCheckedChange={(checked) =>
                onChange({ ...filters, latest: checked as boolean })
              }
            />
            <Label htmlFor="latest" className="text-sm text-[#37255b]/70">
              Latest Uploads
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
}
