import { Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
  isCollapsed: boolean;
}

export function Logo({ isCollapsed }: LogoProps) {
  return (
    <div className={cn(
      "flex items-center",
      isCollapsed ? "justify-center" : "px-4",
      "h-14 border-b border-white/10",
      "transition-all duration-300"
    )}>
      <div className={cn(
        "flex items-center gap-2",
        "group cursor-pointer",
        "hover:opacity-90 transition-opacity"
      )}>
        <div className={cn(
          "relative",
          "flex items-center justify-center",
          "w-7 h-7",
          "bg-white rounded-lg",
          "shadow-lg shadow-white/10",
          "transition-transform duration-300",
          "group-hover:scale-105",
          "overflow-hidden"
        )}>
          <Layers 
            className={cn(
              "h-4 w-4",
              "text-[#4120a9]",
              "transition-transform duration-300",
              "group-hover:rotate-12"
            )} 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent" />
        </div>
        
        {!isCollapsed && (
          <div className={cn(
            "flex flex-col",
            "transition-opacity duration-300",
            isCollapsed ? "opacity-0" : "opacity-100"
          )}>
            <span className="text-base font-bold text-white leading-none">
              STYLY IO
            </span>
            <span className="text-[9px] text-white/60 font-medium">
              XR Content Creation Suite
            </span>
          </div>
        )}
      </div>
    </div>
  );
}