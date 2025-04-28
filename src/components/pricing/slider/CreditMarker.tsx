import { cn } from '@/lib/utils';

interface CreditMarkerProps {
  credits: number;
  position: 'start' | 'middle' | 'end';
}

export function CreditMarker({ credits, position }: CreditMarkerProps) {
  return (
    <div 
      className={cn(
        "flex flex-col",
        "text-center",
        position === 'start' && "items-start",
        position === 'end' && "items-end",
        position === 'middle' && "items-center"
      )}
    >
      <span className="text-xs font-medium text-[#37255b]">
        {credits}
      </span>
      <span className="text-[10px] text-[#37255b]/60">
        credits
      </span>
    </div>
  );
}