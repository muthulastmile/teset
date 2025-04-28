import { Tutorial } from '@/types/tutorial';
import { TutorialCard } from '../TutorialCard';

interface RelatedTutorialsProps {
  tutorials: Tutorial[];
  currentTutorialId: string;
}

export function RelatedTutorials({
  tutorials,
  currentTutorialId,
}: RelatedTutorialsProps) {
  const relatedTutorials = tutorials
    .filter((tutorial) => tutorial.id !== currentTutorialId)
    .slice(0, 3);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[#37255b]">
        Related Tutorials
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {relatedTutorials.map((tutorial) => (
          <TutorialCard
            key={tutorial.id}
            tutorial={tutorial}
            // compact
          />
        ))}
      </div>
    </div>
  );
}
