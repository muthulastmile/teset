import { Badge } from '@/components/ui/badge';
// import { cn } from '@/lib/utils';
// import { typography } from '@/lib/constants/typography';

interface GalleryItemContentProps {
  title: string;
  formattedDate: string;
  categories: string[];
}

export function GalleryItemContent({
  title,
  formattedDate,
  categories,
}: GalleryItemContentProps) {
  return (
    <div className="p-3">
      <h3
        className="text-sm font-medium text-[#37255b] mb-1 truncate"
        title={title}
      >
        {title}
      </h3>
      <p className="text-xs text-[#37255b]/60 mb-2">{formattedDate}</p>
      <div className="flex flex-wrap gap-1">
        {categories.map((category) => (
          <Badge
            key={category}
            variant="secondary"
            className="text-xs px-2 py-0.5 bg-[#d6d8ff] text-[#4120a9] hover:bg-[#d6d8ff]/80"
          >
            {category}
          </Badge>
        ))}
      </div>
    </div>
  );
}
