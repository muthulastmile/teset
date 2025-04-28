import { SurfaceLibraryFilters } from "@/types/surfaceLibrary";
import { librariesList } from "@/components/surface-library/constants";
import { Language } from "@/store/languageSlice";
import { Library } from "@/types/surfaceLibrary"

interface LibraryServiceParams {
    category: string,
    filters: SurfaceLibraryFilters,
    language: Language
}
export class SurfaceLibraryService {
    static getLibraries({ category, filters, language}: LibraryServiceParams) {
        let filteredLibraries = JSON.parse(JSON.stringify(librariesList));
        if (category !== 'All') {
            filteredLibraries = filteredLibraries.filter((library:Library) => library[language].category === category);
        }
    
        if(filters.materialDropdown.length > 0 || filters.brandDropdown.length > 0 || filters.finishDropdown.length > 0) {
            const isMaterialAll = filters.materialDropdown.length === 0;
            const isFinishAll = filters.finishDropdown.length === 0;
            const isBrandAll = filters.brandDropdown.length === 0;

            if(isMaterialAll || isBrandAll || isFinishAll) {
                filteredLibraries = filteredLibraries.filter((library: Library) => {
                    const matchesMaterial = isMaterialAll || filters.materialDropdown.includes(library[language].material);
                    const matchesBrand = isBrandAll || filters.brandDropdown.includes(library[language].brand);
                    const matchesFinish = isFinishAll || filters.finishDropdown.includes(library[language].finish);
              
                    // Show libraries where material matches (if not "All"), and brand/finish match
                    return matchesMaterial && matchesBrand && matchesFinish;
                });
            } else {
                // If none are all
                filteredLibraries = filteredLibraries.filter((library:Library) =>
                    filters.materialDropdown.includes(library[language].material) &&
                    filters.brandDropdown.includes(library[language].brand) &&
                    filters.finishDropdown.includes(library[language].finish)
                );
            }
        }
        return filteredLibraries;
    }
}
