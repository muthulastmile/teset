export type Status = 'available' | 'beta' | 'coming_soon';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}
