import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PricingPlan } from '@/types/pricing';
import { PopularBadge } from './badges/PopularBadge';
import { FeatureList } from './features/FeatureList';
import { CreditSlider } from './slider/CreditSlider';
import { useState } from 'react';
import { creditTiers } from './slider/constants';

interface PricingCardProps {
  plan: PricingPlan;
  period: 'monthly' | 'yearly';
}

export function PricingCard({ plan, period }: PricingCardProps) {
  const [selectedCredits, setSelectedCredits] = useState(
    creditTiers[0].credits
  );
  const selectedTier = creditTiers.find(
    (tier) => tier.credits === selectedCredits
  );

  const getFeatures = () => {
    if (plan.id === 'pay-as-you-go' && selectedTier) {
      return [
        {
          text: `${selectedTier.credits} Credits`,
          highlight: `€${selectedTier.pricePerCredit.toFixed(3)}/Credit`,
        },
        ...plan.features.slice(1),
      ];
    }
    return plan.features;
  };

  return (
    <div
      className={cn(
        'relative bg-white rounded-xl border border-[#d6d8ff]',
        'flex flex-col h-full',
        'transition-all duration-300',
        'hover:shadow-xl hover:shadow-[#4120a9]/5',
        'group',
        plan.isRecommended && 'ring-2 ring-[#FF8138]'
      )}
    >
      {plan.badge === 'MOST POPULAR' && <PopularBadge />}

      <div className="p-6 pb-4">
        <div className="text-center h-[180px] flex flex-col">
          <h3 className="text-xl font-semibold text-[#37255b] mb-2">
            {plan.name}
          </h3>
          {plan.subheading && (
            <p className="text-lg text-[#FF8138] font-medium mb-2">
              {plan.subheading}
            </p>
          )}

          {plan.id === 'pay-as-you-go' ? (
            <CreditSlider
              onValueChange={() => setSelectedCredits}
              className="mt-4"
            />
          ) : (
            <div className="mb-4 flex-grow flex flex-col items-center justify-center">
              <div className="flex items-center justify-center gap-1">
                <span className="text-3xl font-bold text-[#4120a9]">
                  {plan.id === 'studio' ? 'From €' : '€'}
                  {plan.price}
                </span>
                {plan.id !== 'studio' && (
                  <span className="text-sm text-[#37255b]/60">
                    / {period === 'yearly' ? 'year' : 'month'}
                  </span>
                )}
              </div>
              {plan.id === 'studio' && (
                <p className="text-sm text-[#37255b]/60 mt-1">
                  Custom pricing for enterprise needs
                </p>
              )}
              <div className="h-1 w-16 bg-[#FF8138]/20 rounded-full mx-auto mt-3" />
            </div>
          )}
        </div>

        <p className="text-[#37255b]/70 text-sm text-center min-h-[40px]">
          {plan.description}
        </p>
      </div>

      <div className="px-6 flex-grow">
        <FeatureList features={getFeatures()} />
      </div>

      <div className="p-6 h-[88px] flex items-center">
        <Button
          className={cn(
            'w-full',
            plan.isRecommended
              ? [
                  'bg-gradient-to-r from-[#FF8138] to-[#FFB938]',
                  'hover:from-[#FF9852] hover:to-[#FFC252]',
                  'text-white shadow-lg shadow-orange-500/20',
                  'hover:shadow-orange-500/30',
                ]
              : ['bg-[#4120a9] hover:bg-[#37255b]', 'text-white'],
            'transition-all duration-300',
            'hover:scale-[1.02]'
          )}
        >
          {plan.buttonText}
        </Button>
      </div>
    </div>
  );
}
