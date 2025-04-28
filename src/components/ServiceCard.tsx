import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  categories: string[];
}

export function ServiceCard({ title, description, image, categories }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-200 transition-all hover:shadow-lg">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-6">
        <div className="flex gap-2 mb-4">
          {categories.map((category) => (
            <Badge 
              key={category}
              variant="secondary" 
              className="bg-[#E8F5E9] text-[#0E4E3B] hover:bg-[#E8F5E9]"
            >
              {category}
            </Badge>
          ))}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">10 credits per generation</span>
          <Button className="bg-[#0E4E3B] hover:bg-[#0B3B2E]">
            Start
          </Button>
        </div>
      </div>
    </div>
  );
}