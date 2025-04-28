import { ExternalLink } from 'lucide-react';
// import { cn } from '@/lib/utils';
import {
  sectionStyles,
  iconContainerStyles,
  contentStyles,
  titleStyles,
  subtitleStyles,
} from './styles';

interface StylySectionProps {
  isCollapsed: boolean;
}

export function StylySection({ isCollapsed }: StylySectionProps) {
  return (
    <a
      href="https://styly.io"
      target="_blank"
      rel="noopener noreferrer"
      className={sectionStyles({ isCollapsed })}
    >
      <div className={iconContainerStyles}>
        <img
          src="https://styly.io/favicon.ico"
          alt="STYLY logo"
          className="w-5 h-5"
        />
      </div>

      {!isCollapsed && (
        <div className={contentStyles}>
          <div className="flex items-center justify-between">
            <span className={titleStyles}>STYLY</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/60 group-hover:text-white" />
          </div>
          <span className={subtitleStyles}>
            Create XR content in your browser
          </span>
        </div>
      )}
    </a>
  );
}
