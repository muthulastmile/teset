import { AnimatePresence, motion } from 'framer-motion';
import { Tutorial } from '@/types/tutorial';
import { cn } from '@/lib/utils';

interface SearchResultsProps {
  results: Tutorial[];
  isVisible: boolean;
  onSelect: (tutorial: Tutorial) => void;
}

export function SearchResults({ results, isVisible, onSelect }: SearchResultsProps) {
  if (!isVisible || results.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className={cn(
          "absolute left-0 right-0 top-full mt-2",
          "bg-white rounded-lg",
          "border border-[#d6d8ff]",
          "shadow-xl",
          "max-h-[300px] overflow-y-auto",
          "z-50"
        )}
      >
        <div className="p-2">
          {results.map((tutorial) => (
            <button
              key={tutorial.id}
              onClick={() => onSelect(tutorial)}
              className={cn(
                "w-full text-left",
                "px-3 py-2 rounded-md",
                "hover:bg-[#4120a9]/5",
                "transition-colors duration-200"
              )}
            >
              <h3 className="text-sm font-medium text-[#37255b] mb-1">
                {tutorial.title}
              </h3>
              <p className="text-xs text-[#37255b]/60 line-clamp-1">
                {tutorial.description}
              </p>
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}