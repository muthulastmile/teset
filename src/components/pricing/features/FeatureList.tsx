import { Check } from 'lucide-react';
import { PricingFeature } from '@/types/pricing';
import { cn } from '@/lib/utils';
import { CreditFeature } from './CreditFeature';

interface FeatureListProps {
  features: (string | PricingFeature)[];
  isSmall?: boolean;
}

export function FeatureList({ features, isSmall }: FeatureListProps) {
  return (
    <ul className={`${isSmall ? 'space-y-2' : 'space-y-4'}`}>
      {features.map((feature, index) => (
        <li
          key={index}
          className={`flex items-start ${isSmall ? 'gap-2' : 'gap-3'}`}
        >
          <div className="mt-0.5">
            <div
              className={cn(
                'w-4 h-4 rounded-full',
                'flex items-center justify-center',
                'bg-[#4120a9]/10'
              )}
            >
              <Check className="w-3 h-3 text-[#4120a9]" />
            </div>
          </div>
          <div className="flex-1">
            {typeof feature === 'string' ? (
              <span
                className={`${
                  isSmall ? 'text-xs' : 'text-sm'
                } leading-relaxed text-[#37255b]/80 font-medium`}
              >
                {feature}
              </span>
            ) : (
              <CreditFeature
                text={feature.text}
                highlight={feature.highlight}
              />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
