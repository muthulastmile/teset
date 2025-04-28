import { cn } from '@/lib/utils';
import { type SliderBaseProps } from './types';

interface SliderMarksProps extends SliderBaseProps {
  value: number;
}

export function SliderMarks({ value, tiers }: SliderMarksProps) {
  return (
    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0">
      <div className="flex justify-between px-[10px]">
        {tiers.map((_, index) => (
          <div 
            key={index}
            className={cn(
              "w-1 h-3 rounded-full",
              "transition-colors duration-200",
              value >= index ? "bg-[#4120a9]" : "bg-[#4120a9]/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}