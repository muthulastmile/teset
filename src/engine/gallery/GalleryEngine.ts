// ```typescript
// import { GalleryManager } from '../../manager/gallery/GalleryManager';
// import { GalleryImage } from '../../model/GalleryImage';

// export class GalleryEngine {
//   private galleryManager: GalleryManager;

//   constructor() {
//     this.galleryManager = new GalleryManager();
//   }

//   async getImages(): Promise<GalleryImage[]> {
//     try {
//       return await this.galleryManager.getImages();
//     } catch (error) {
//       throw new Error('Failed to fetch images');
//     }
//   }

//   async deleteImage(id: string): Promise<void> {
//     try {
//       await this.galleryManager.deleteImage(id);
//     } catch (error) {
//       throw new Error('Failed to delete image');
//     }
//   }

//   async shareImage(id: string): Promise<void> {
//     try {
//       await this.galleryManager.shareImage(id);
//     } catch (error) {
//       throw new Error('Failed to share image');
//     }
//   }
// }
// ```
