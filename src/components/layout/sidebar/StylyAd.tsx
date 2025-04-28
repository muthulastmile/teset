import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StylyAdProps {
  isCollapsed: boolean;
}

export function StylyAd({ isCollapsed }: StylyAdProps) {
  return (
    <a 
      href="https://styly.cc"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group px-3 py-4",
        "border-t border-b border-white/10",
        "hover:bg-white/5 transition-colors",
        "flex items-center gap-3",
        isCollapsed && "justify-center"
      )}
    >
      <div className={cn(
        "w-8 h-8 rounded-full bg-white/10",
        "flex items-center justify-center",
        "group-hover:bg-white/20 transition-colors"
      )}>
        <img 
          src="https://styly.cc/favicon.ico" 
          alt="Styly logo"
          className="w-6 h-6"
        />
      </div>
      
      {!isCollapsed && (
        <div className="flex-1 min-w-0">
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