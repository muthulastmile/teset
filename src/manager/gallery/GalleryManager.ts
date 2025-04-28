// ```typescript
// import { supabase } from '../../lib/supabase';
// import { GalleryImage, GalleryFilters } from '../../model/GalleryImage';

// export class GalleryManager {
//   async getImages(filters?: GalleryFilters): Promise<GalleryImage[]> {
//     let query = supabase
//       .from('gallery_images')
//       .select('*');

//     if (filters?.categories?.length) {
//       query = query.in('category', filters.categories);
//     }

//     if (filters?.search) {
//       query = query.ilike('title', `%${filters.search}%`);
//     }

//     if (filters?.sortBy) {
//       query = query.order(filters.sortBy, { ascending: filters.order === 'asc' });
//     }

//     const { data, error } = await query;
//     if (error) throw error;
//     return data;
//   }

//   async deleteImage(id: string): Promise<void> {
//     const { error } = await supabase
//       .from('gallery_images')
//       .delete()
//       .eq('id', id);

//     if (error) throw error;
//   }

//   async shareImage(id: string): Promise<void> {
//     const { data, error } = await supabase
//       .from('gallery_images')
//       .select('imageUrl')
//       .eq('id', id)
//       .single();

//     if (error) throw error;

//     if (navigator.share) {
//       await navigator.share({
//         title: 'Shared Image',
//         url: data.imageUrl,
//       });
//     }
//   }
// }
// ```
