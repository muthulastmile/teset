import { useState, useEffect } from "react";
import { Tutorial, TutorialFiltersNew } from "@/types/tutorial";
import { TutorialService } from "@/services/tutorialService";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";

export function useTutorials() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<TutorialFiltersNew>({
    difficulties: [],
    popular: false,
    latest: true,
  });

  const language = useSelector(
    (state: RootState) => state.languageState as Language
  );

  useEffect(() => {
    const fetchTutorials = async () => {
      try {
        setIsLoading(true);
        const data = await TutorialService.getTutorials({
          category: activeCategory,
          search: searchQuery,
          filters,
          lang: language,
        });
        setTutorials(data);
      } catch (error) {
        console.error("Failed to fetch tutorials:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTutorials();
  }, [activeCategory, searchQuery, filters, language]);

  return {
    tutorials,
    isLoading,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
  };
}
