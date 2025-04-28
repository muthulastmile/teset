import { cn } from '@/lib/utils';
import { creditUsage } from './constants';

export function CreditUsageTable() {
  return (
    <div className="w-[280px]">
      <h3 className="text-[#FF8138] font-semibold mb-4 text-center tracking-wide">
        CREDIT USAGE
      </h3>
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-medium text-[#37255b] mb-2">
          <span>FEATURE</span>
          <span>Per Generation</span>
        </div>
        {creditUsage.map((item) => (
          <div 
            key={item.feature}
            className={cn(
              "flex items-center justify-between py-2",
              "text-xs text-[#37255b]/80",
              "border-b border-[#d6d8ff]/50 last:border-0"
            )}
          >
            <span className="font-medium">{item.feature}</span>
            <span>{item.credits} Credit{item.credits !== 1 && 's'}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#37255b]/60 mt-4 text-center">
        *Credit usage may vary based on complexity and quality settings
      </p>
    </div>
  );
}