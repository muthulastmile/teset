import { ReactNode } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { CreditUsageTable } from './CreditUsageTable';

interface CreditTooltipProps {
  children: ReactNode;
}

export function CreditTooltip({ children }: CreditTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip delayDuration={300}>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent 
          side="right" 
          align="start"
          className="p-4 bg-white border border-[#d6d8ff] shadow-xl"
        >
          <CreditUsageTable />
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}