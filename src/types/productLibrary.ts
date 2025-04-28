export interface ProductLibraryFilters {
    [key: string]: string[];
    materialDropdown: string[],
    styleDropdown: string[],
    brandDropdown: string[],
    typeDropdown: string[]
}

export interface ProductItem {
    title: string;
    description: string;
    material: string,
    style: string,
    brand: string,
    type: string,
    category: string;
    img_thumbnail: string;
}

export interface Product {
    id: number;
    en: ProductItem,
    fr: ProductItem,
    es: ProductItem,
    ko: ProductItem  
}