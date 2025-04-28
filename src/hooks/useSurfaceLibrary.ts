import { useState, useEffect } from "react";
import { SurfaceLibraryFilters, Library } from "@/types/surfaceLibrary";
import { librariesList } from "@/components/surface-library/constants";
import { SurfaceLibraryService } from "@/services/surfaceLibraryService";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { Language } from "@/store/languageSlice";

export function useSurfaceLibrary() {
  const language: Language = useSelector((state: RootState) => state.languageState) as Language || 'en';
  const [filters, setFilters] = useState<SurfaceLibraryFilters>({
    materialDropdown: [],
    finishDropdown: [],
    brandDropdown: []
  });
  const [activeCategory, setActiveCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [libraries, setLibraries] = useState<Library[]>(librariesList);

  useEffect(() => {
    const fetchLibraries = async () => {
      try {
        setIsLoading(true);
        const data = SurfaceLibraryService.getLibraries({
          category: activeCategory,
          filters,
          language
        });
        setLibraries(data);
      } catch (error) {
        console.error("Failed to fetch tutorials:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLibraries();
  }, [activeCategory, filters]);

  
  return {
    filters,
    setFilters,
    activeCategory,
    setActiveCategory,
    libraries,
    setLibraries,
    isLoading,
    setIsLoading
  };
}
