import { useState } from 'react';
import { cn } from '@/lib/utils';
import { CreditValue } from './CreditValue';
import { SliderTrack } from './SliderTrack';
import { SliderMarkers } from './SliderMarkers';
import { creditTiers } from './constants';
import { CreditTier } from './types';

interface CreditSliderProps {
  onValueChange: (value: CreditTier) => void;
  className?: string;
  isSmall?: boolean;
}

export function CreditSlider({
  onValueChange,
  className,
  isSmall,
}: CreditSliderProps) {
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);
  const selectedTier = creditTiers[selectedTierIndex];

  const handleValueChange = (value: number[]) => {
    const index = value[0];

    setSelectedTierIndex(index);
    onValueChange(creditTiers[index]);
  };

  return (
    <div className={cn(`${isSmall ? 'space-y-1' : 'space-y-6'}`, className)}>
      <CreditValue
        credits={selectedTier.credits}
        pricePerCredit={selectedTier.pricePerCredit}
        totalPrice={selectedTier.price}
        isSmall={isSmall}
      />

      <div className="px-2">
        <SliderTrack
          value={selectedTierIndex}
          min={0}
          max={creditTiers.length - 1}
          step={1}
          onChange={handleValueChange}
          tiers={creditTiers}
        />
        <SliderMarkers tiers={creditTiers} />
      </div>
    </div>
  );
}
