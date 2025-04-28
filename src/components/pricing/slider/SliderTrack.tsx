import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { type SliderBaseProps } from './types';
import { SliderMarks } from './SliderMarks';

interface SliderTrackProps extends SliderBaseProps {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number[]) => void;
}

export function SliderTrack({
  value,
  min,
  max,
  step,
  onChange,
  tiers,
}: SliderTrackProps) {
  return (
    <div className="relative py-2">
      <SliderMarks value={value} tiers={tiers} />
      <Slider
        defaultValue={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={onChange}
        className={cn(
          'relative z-10',
          '[&_[role=slider]]:h-4',
          '[&_[role=slider]]:w-4',
          '[&_[role=slider]]:rounded-full',
          '[&_[role=slider]]:bg-[#4120a9]',
          '[&_[role=slider]]:border-2',
          '[&_[role=slider]]:border-white',
          '[&_[role=slider]]:shadow-lg',
          '[&_[role=slider]]:transition-all',
          '[&_[role=slider]]:duration-200',
          '[&_[role=slider]]:hover:scale-110',
          '[&_[role=slider]]:hover:shadow-xl',
          '[&_[role=slider]]:focus:scale-110',
          '[&_[role=slider]]:focus:ring-2',
          '[&_[role=slider]]:focus:ring-[#4120a9]/50',
          '[&_[role=slider]]:focus:ring-offset-2',
          '[&_.range]:h-1',
          '[&_.range]:bg-[#4120a9]',
          '[&_[data-orientation=horizontal]]:h-1',
          '[&_[data-orientation=horizontal]]:bg-[#4120a9]/20'
        )}
      />
    </div>
  );
}
