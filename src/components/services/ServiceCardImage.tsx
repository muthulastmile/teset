import { ImageOverlay } from '@/components/ui/ImageOverlay';

interface ServiceCardImageProps {
  image: string;
  title: string;
}

export function ServiceCardImage({ image, title }: ServiceCardImageProps) {
  return (
    <ImageOverlay
      src={image}
      alt={title}
      title={title}
      className="aspect-video"
    />
  );
}