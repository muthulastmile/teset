import { cn } from '@/lib/utils';

interface PricingToggleProps {
  period: 'monthly' | 'yearly';
  onPeriodChange: (period: 'monthly' | 'yearly') => void;
  className?: string;
}

export function PricingToggle({ period, onPeriodChange, className }: PricingToggleProps) {
  return (
    <div className={cn(
      "inline-flex gap-1 bg-white rounded-full p-0.5 border border-[#d6d8ff]",
      className
    )}>
      <button 
        onClick={() => onPeriodChange('monthly')}
        className={cn(
          "px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",
          period === 'monthly' 
            ? "bg-[#FF8138] text-white shadow-sm" 
            : "text-[#37255b] hover:bg-[#d6d8ff]/10"
        )}
      >
        Monthly
      </button>
      <button 
        onClick={() => onPeriodChange('yearly')}
        className={cn(
          "px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",
          period === 'yearly' 
            ? "bg-[#FF8138] text-white shadow-sm" 
            : "text-[#37255b] hover:bg-[#d6d8ff]/10"
        )}
      >
        Yearly
      </button>
    </div>
  );
}