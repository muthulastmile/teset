import { cn } from '@/lib/utils';

interface GalleryImageProps {
  imageUrl: string;
  title: string;
  isHovered: boolean;
  children: React.ReactNode;
}

export function GalleryImage({ 
  imageUrl, 
  title, 
  isHovered, 
  children 
}: GalleryImageProps) {
  return (
    <div className="aspect-[3/2] relative overflow-hidden">
      <img 
        src={imageUrl} 
        alt={`AI-enhanced ${title.toLowerCase()}`}
        className={cn(
          "object-cover w-full h-full transition-transform duration-300",
          isHovered && "scale-105"
        )}
      />
      {children}
    </div>
  );
}