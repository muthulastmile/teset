import { type SliderBaseProps } from './types';
import { CreditMarker } from './CreditMarker';

export function SliderMarkers({ tiers }: SliderBaseProps) {
  return (
    <div className="flex justify-between px-1 mt-2">
      {tiers.map((tier, index) => (
        <CreditMarker
          key={index}
          credits={tier.credits}
          position={
            index === 0
              ? 'start'
              : index === tiers.length - 1
              ? 'end'
              : 'middle'
          }
        />
      ))}
    </div>
  );
}
