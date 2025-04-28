export interface SurfaceLibraryFilters {
  [key: string]: string[];
  materialDropdown: string[],
  finishDropdown: string[],
  brandDropdown: string[]
  }
export interface LibraryItem {
  title: string;
  description: string;
  thumbnail: string;
  material: string,
  finish: string,
  brand: string,
  category: string;
  img_thumbnail: string;
}

export interface Library {
  id: number;
  en: LibraryItem,
  fr: LibraryItem,
  es: LibraryItem,
  ko: LibraryItem  
}