import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { TutorialFiltersNew } from "@/types/tutorial";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

interface TutorialFilterPanelProps {
  filters: TutorialFiltersNew;
  onChange: (filters: TutorialFiltersNew) => void;
}

export const difficulties = {
  en: ["Beginner", "Intermediate", "Advanced"],
  fr: ["Débutant", "Intermédiaire", "Avancé"],
  es: ["Principiante", "Intermedio", "Avanzado"],
  ko: ["초보", "중급", "고급"],
};

const difficultiesHeader = {
  en: "Difficulty Level",
  fr: "Niveau de difficulté",
  es: "Nivel de dificultad",
  ko: "난이도",
};

export function TutorialFilterPanel({
  filters,
  onChange,
}: TutorialFilterPanelProps) {
  const language = useSelector((state: RootState) => state.languageState);

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-[#37255b]">
        {difficultiesHeader[language as Language]}
      </h3>
      <div className="space-y-2">
        {difficulties[language as Language].map((level) => (
          <div key={level} className="flex items-center space-x-2">
            <Checkbox
              id={level}
              checked={filters.difficulties.includes(level)}
              onCheckedChange={(checked) => {
                onChange({
                  difficulties: checked
                    ? [...filters.difficulties, level]
                    : filters.difficulties.filter((d) => d !== level),
                  popular: false,
                  latest: false,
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
  );
}
