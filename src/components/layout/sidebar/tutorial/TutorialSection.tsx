import { BookOpen } from 'lucide-react';
// import { cn } from '@/lib/utils';
import { sectionStyles, iconContainerStyles, contentStyles } from './styles';

interface TutorialSectionProps {
  isCollapsed: boolean;
}

export function TutorialSection({ isCollapsed }: TutorialSectionProps) {
  return (
    <button
      className={sectionStyles({ isCollapsed })}
      onClick={() => window.open('/tutorial', '_blank')}
    >
      <div className={iconContainerStyles}>
        <BookOpen className="w-4 h-4 text-white" />
      </div>

      {!isCollapsed && (
        <div className={contentStyles}>
          <span className="text-[13px] font-medium text-white/90">
            Quick Tutorial
          </span>
          <span className="text-[11px] text-white/60">Learn the basics</span>
        </div>
      )}
    </button>
  );
}
