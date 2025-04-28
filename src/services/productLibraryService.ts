import { ProductLibraryFilters } from "@/types/productLibrary";
import { productLibraries } from "@/components/product-library/constants";
import { Language } from "@/store/languageSlice";
import { Product } from "@/types/productLibrary"

interface ProductLibraryServiceParams {
    category: string,
    filters: ProductLibraryFilters,
    language: Language
}
export class ProductLibraryService {
    static getProducts({ category, filters, language}: ProductLibraryServiceParams) {
        let filteredProducts = JSON.parse(JSON.stringify(productLibraries));
        if (category !== 'All') {
            filteredProducts = filteredProducts.filter((product: Product) => product[language].category === category);
        }
    
        if(filters.materialDropdown.length > 0 || filters.brandDropdown.length > 0 || filters.styleDropdown.length > 0 || filters.typeDropdown.length > 0) {
            const isMaterialAll = filters.materialDropdown.length === 0;
            const isStyleAll = filters.styleDropdown.length === 0;
            const isBrandAll = filters.brandDropdown.length === 0;
            const isTypeAll = filters.typeDropdown.length === 0;

            if(isMaterialAll || isBrandAll || isStyleAll || isTypeAll) {
                filteredProducts = filteredProducts.filter((product: Product) => {
                    const matchesMaterial = isMaterialAll || filters.materialDropdown.includes(product[language].material);
                    const matchesBrand = isBrandAll || filters.brandDropdown.includes(product[language].brand);
                    const matchesStyle = isStyleAll || filters.styleDropdown.includes(product[language].style);
                    const matchesType = isTypeAll || filters.typeDropdown.includes(product[language].type);
              
                    // Show libraries where material matches (if not "All"), and brand/finish match
                    return matchesMaterial && matchesBrand && matchesStyle && matchesType;
                });
            } else {
                // If none are all
                filteredProducts = filteredProducts.filter((product:Product) =>
                    filters.materialDropdown.includes(product[language].material) &&
                    filters.brandDropdown.includes(product[language].brand) &&
                    filters.styleDropdown.includes(product[language].style) &&
                    filters.typeDropdown.includes(product[language].style)
                );
            }
        }
        return filteredProducts;
    }
}
