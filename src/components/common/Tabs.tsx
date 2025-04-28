import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { cn } from '@/lib/utils';

interface Category {
    id: string,
    label: string,
    icon: string
}
interface TabContainerProps {
  activeCategory: string;
  categories: Category[];
  onChange: (category: string) => void;
}

export function TabContainer({ activeCategory, categories, onChange }: TabContainerProps) {
  return (
    <Tabs value={activeCategory} onValueChange={onChange}>
      <TabsList className="w-full justify-start overflow-x-auto gap-2px">
        {categories.map((category) => (
          <TabsTrigger 
            key={category.id} 
            value={category.id}
            className={cn(
              "min-w-fit ml-1 tabs-trigger", 
            )}
          >
            {category.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}