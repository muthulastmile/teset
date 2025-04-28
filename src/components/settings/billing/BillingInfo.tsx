import { CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { typography } from '@/lib/constants/typography';

export function BillingInfo() {
  return (
    <div className="bg-white border border-[#d6d8ff] rounded-lg p-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-[#d6d8ff]/20 rounded-lg">
          <CreditCard className="w-6 h-6 text-[#4120a9]" />
        </div>
        
        <div>
          <h3 className={cn(typography.heading.card, "mb-1")}>
            Credit Card ending in 4242
          </h3>
          <p className={typography.body.small}>
            Expires 12/2024
          </p>
        </div>
      </div>
    </div>
  );
}