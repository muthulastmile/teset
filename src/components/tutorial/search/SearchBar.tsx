import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SearchBar({ value, onChange, className }: SearchBarProps) {
  return (
    <div className={cn(
      "relative group",
      "bg-white rounded-lg",
      "border border-[#d6d8ff]",
      "transition-all duration-200",
      "hover:border-[#4120a9]/30",
      "focus-within:border-[#4120a9]",
      "focus-within:ring-4 focus-within:ring-[#4120a9]/10",
      "shadow-sm hover:shadow-md",
      className
    )}>
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        <Search className="w-4 h-4 text-[#4120a9]/40 group-hover:text-[#4120a9]/60 group-focus-within:text-[#4120a9]" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tutorials..."
        className={cn(
          "w-full bg-transparent",
          "pl-10 pr-9 py-2.5",
          "text-[#37255b] placeholder:text-[#37255b]/40",
          "text-sm",
          "focus:outline-none",
          "transition-colors duration-200"
        )}
      />

      {value && (
        <button
          onClick={() => onChange('')}
          className={cn(
            "absolute inset-y-0 right-3",
            "flex items-center",
            "text-[#37255b]/40 hover:text-[#37255b]",
            "transition-colors duration-200"
          )}
        >
          <X className="w-4 h-4" />
          <span className="sr-only">Clear search</span>
        </button>
      )}
    </div>
  );
}