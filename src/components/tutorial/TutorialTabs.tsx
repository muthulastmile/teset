import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tutorialCategories } from '@/lib/constants/tutorials';

interface TutorialTabsProps {
  activeCategory: string;
  onChange: (category: string) => void;
}

export function TutorialTabs({ activeCategory, onChange }: TutorialTabsProps) {
  return (
    <Tabs value={activeCategory} onValueChange={onChange}>
      <TabsList className="w-full justify-start overflow-x-auto">
        {tutorialCategories.map((category) => (
          <TabsTrigger 
            key={category.id} 
            value={category.id}
            className="min-w-fit"
          >
            {category.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}