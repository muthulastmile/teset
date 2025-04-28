import { Info } from 'lucide-react';
import { CreditTooltip } from '../tooltip/CreditTooltip';
import { cn } from '@/lib/utils';

interface CreditFeatureProps {
  text: string;
  highlight?: string;
}

export function CreditFeature({ text, highlight }: CreditFeatureProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm leading-relaxed">
        <span className="text-[#37255b]/80 font-medium">{text}</span>
        {highlight && (
          <span className="ml-1.5 text-[#FF8138] font-medium">
            ({highlight})
          </span>
        )}
      </span>
      <CreditTooltip>
        <button className={cn(
          "p-1 rounded-full",
          "text-[#37255b]/40 hover:text-[#37255b]/60",
          "transition-colors duration-200"
        )}>
          <Info className="w-3.5 h-3.5" />
          <span className="sr-only">View credit usage</span>
        </button>
      </CreditTooltip>
    </div>
  );
}