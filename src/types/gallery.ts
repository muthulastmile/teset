export interface GalleryImage {
  id: string;
  title: string;
  imageUrl: string;
  categories: string[];
  createdAt: string;
}

export type GalleryCategory = 'All' | 'Interiors' | 'Exteriors' | 'Landscapes';