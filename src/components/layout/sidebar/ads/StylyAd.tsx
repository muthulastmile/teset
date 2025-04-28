import { ExternalLink } from 'lucide-react';
// import { cn } from '@/lib/utils';
import { adStyles, logoContainerStyles, contentStyles } from './styles';

interface StylyAdProps {
  isCollapsed: boolean;
}

export function StylyAd({ isCollapsed }: StylyAdProps) {
  return (
    <a
      href="https://styly.io"
      target="_blank"
      rel="noopener noreferrer"
      className={adStyles({ isCollapsed })}
    >
      <div className={logoContainerStyles}>
        <img
          src="https://styly.io/favicon.ico"
          alt="STYLY logo"
          className="w-6 h-6"
        />
      </div>

      {!isCollapsed && (
        <div className={contentStyles}>
          <div className="flex items-center justify-between">
            <span className="text-white font-medium">STYLY</span>
            <ExternalLink className="w-4 h-4 text-white/60 group-hover:text-white" />
          </div>
          <p className="text-xs text-white/60 truncate">
            Create XR content in your browser
          </p>
        </div>
      )}
    </a>
  );
}
