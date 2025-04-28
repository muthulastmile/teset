import { cn } from '@/lib/utils';
import { typography } from '@/lib/constants/typography';

export function GalleryHeader() {
  return (
    <div className="text-center mb-12">
      <h1 className={cn(typography.heading.primary, "mb-4")}>My Gallery</h1>
      <p className={cn(typography.body.large, "max-w-2xl mx-auto")}>
        View and manage your AI-enhanced architectural visualizations. Each image showcases 
        your unique design vision brought to life through our advanced rendering technology.
      </p>
    </div>
  );
}