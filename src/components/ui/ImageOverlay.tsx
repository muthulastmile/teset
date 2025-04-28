import { cn } from '@/lib/utils';

interface ImageOverlayProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  title?: string;
}

export function ImageOverlay({ className, title, alt, ...props }: ImageOverlayProps) {
  return (
    <div className={cn(
      "relative overflow-hidden group",
      className
    )}>
      <img
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        alt={alt}
        {...props}
      />
      {title && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <h3 className="text-white text-xl font-semibold">{title}</h3>
        </div>
      )}
    </div>
  );
}