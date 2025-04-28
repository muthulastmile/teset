import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickTutorialProps {
  isCollapsed: boolean;
}

export function QuickTutorial({ isCollapsed }: QuickTutorialProps) {
  return (
    <button 
      className={cn(
        "w-full flex items-center gap-3",
        "px-3 py-2 rounded-md",
        "text-white/70 hover:text-white",
        "hover:bg-white/10 transition-colors",
        isCollapsed && "justify-center"
      )}
    >
      <BookOpen className="w-[18px] h-[18px] flex-shrink-0" />
      {!isCollapsed && "Quick Tutorial"}
    </button>
  );
}