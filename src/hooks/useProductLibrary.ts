import { useState, useEffect } from "react";
import { ProductLibraryFilters, Product } from "@/types/productLibrary";
import { productLibraries } from "@/components/product-library/constants";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { Language } from "@/store/languageSlice";
import { ProductLibraryService } from "@/services/productLibraryService";


export function useProductLibrary() {
    const language: Language = useSelector((state: RootState) => state.languageState) as Language || 'en';
    const [filters, setFilters] = useState<ProductLibraryFilters>({
        materialDropdown: [],
        styleDropdown: [],
        brandDropdown: [],
        typeDropdown: []
    });
    const [activeCategory, setActiveCategory] = useState("All");
    const [isLoading, setIsLoading] = useState(true);
    const [products, setProducts] = useState<Product[]>(productLibraries);
    
    useEffect(() => {
        const fetchProducts = async () => {
          try {
            setIsLoading(true);
            const data = ProductLibraryService.getProducts({
              category: activeCategory,
              filters,
              language
            });
            setProducts(data);
          } catch (error) {
            console.error("Failed to fetch tutorials:", error);
          } finally {
            setIsLoading(false);
          }
        };
    
        fetchProducts();
      }, [activeCategory, filters]);
    return {
        filters,
        setFilters,
        activeCategory,
        setActiveCategory,
        products,
        setProducts,
        isLoading,
        setIsLoading
    }
}