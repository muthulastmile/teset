import { BookOpen } from 'lucide-react';
// import { cn } from '@/lib/utils';
import {
  sectionStyles,
  iconContainerStyles,
  contentStyles,
  titleStyles,
  subtitleStyles,
} from './styles';

interface TutorialSectionProps {
  isCollapsed: boolean;
}

export function TutorialSection({ isCollapsed }: TutorialSectionProps) {
  return (
    <a href="#" className={sectionStyles({ isCollapsed })}>
      <div className={iconContainerStyles}>
        <BookOpen className="w-4 h-4 text-white" />
      </div>

      {!isCollapsed && (
        <div className={contentStyles}>
          <span className={titleStyles}>Quick Tutorial</span>
          <span className={subtitleStyles}>Learn STYLY IO basics</span>
        </div>
      )}
    </a>
  );
}
