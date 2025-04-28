import { TutorialCard } from './TutorialCard';
import { Tutorial } from '@/types/tutorial';

interface TutorialGridProps {
  tutorials: Tutorial[];
  isLoading: boolean;
}

export function TutorialGrid({ tutorials, isLoading }: TutorialGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="aspect-video bg-[#d6d8ff]/20 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tutorials.map((tutorial) => (
        <TutorialCard key={tutorial.id} tutorial={tutorial} />
      ))}
    </div>
  );
}