import { Button } from '@/components/ui/button';
import { typography } from '@/lib/constants/typography';
import { cn } from '@/lib/utils';
import { styles } from '@/lib/constants/styles';

interface BillingHeaderProps {
  onEdit: () => void;
}

export function BillingHeader({ onEdit }: BillingHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className={cn(typography.heading.secondary, 'mb-1')}>
          Payment Method
        </h2>
        <p className={typography.body.default}>
          Update your billing details and payment method
        </p>
      </div>
      <Button
        variant="ghost"
        onClick={onEdit}
        className={cn(
          'border-[#FF8138] text-[#FF8138]',
          'hover:bg-[#FF8138]/5',
          'transition-colors duration-200',
          styles.buttonBase
        )}
      >
        Update Payment
      </Button>
    </div>
  );
}
