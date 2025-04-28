import { useState, useEffect } from 'react';
import { GalleryImage } from '@/types/gallery';
import { GalleryService } from '@/services/galleryService';

export function useGalleryImages() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        const data = await GalleryService.getImages();
        setImages(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch images'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, []);

  const deleteImage = async (id: string) => {
    try {
      await GalleryService.deleteImage(id);
      setImages(prevImages => prevImages.filter(img => img.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete image'));
    }
  };

  const shareImage = async (id: string) => {
    try {
      await GalleryService.shareImage(id);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to share image'));
    }
  };

  return {
    images,
    isLoading,
    error,
    deleteImage,
    shareImage,
  };
}