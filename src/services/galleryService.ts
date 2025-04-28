import { GalleryImage } from "@/types/gallery";
import { mockGalleryImages } from "@/data/gallery";

export class GalleryService {
  static async getImages(): Promise<GalleryImage[]> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return mockGalleryImages;
  }

  static async deleteImage(id: string): Promise<void> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    console.log(`Image ${id} deleted`);
  }

  static async shareImage(id: string): Promise<void> {
    const image = mockGalleryImages.find((img) => img.id === id);
    if (image && navigator.share) {
      await navigator.share({
        title: image.title,
        text: "Check out this architectural visualization!",
        url: image.imageUrl,
      });
    }
  }
}
