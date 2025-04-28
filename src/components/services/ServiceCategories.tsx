import { Badge } from '@/components/ui/badge';

interface ServiceCategoriesProps {
  categories: string[];
}

export function ServiceCategories({ categories }: ServiceCategoriesProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-3">
      {categories.map((category) => (
        <Badge 
          key={category}
          variant="secondary" 
          className="bg-[#d6d8ff] text-[#4120a9] hover:bg-[#d6d8ff]/80"
        >
          {category}
        </Badge>
      ))}
    </div>
  );
}