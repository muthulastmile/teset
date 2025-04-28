import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TutorialSectionProps {
  isCollapsed: boolean;
}

export function TutorialSection({ isCollapsed }: TutorialSectionProps) {
  return (
    <a 
      href="#"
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
        <BookOpen className="w-4 h-4 text-white" />
      </div>
      
      {!isCollapsed && (
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-white font-medium">Quick Tutorial</span>
          </div>
          <p className="text-xs text-white/60 truncate">
            Learn how to use Arch AI Suite
          </p>
        </div>
      )}
    </a>
  );
}