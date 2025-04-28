// import { cn } from '@/lib/utils';

interface PriceDisplayProps {
  price: number;
  period: 'monthly' | 'yearly';
  discount?: number;
  isEnterprise?: boolean;
}

export function PriceDisplay({
  price,
  period,
  discount,
  isEnterprise,
}: PriceDisplayProps) {
  return (
    <div className="mb-4 flex-grow flex flex-col items-center justify-center">
      <div className="flex items-center justify-center gap-1">
        <span className="text-3xl font-bold text-[#4120a9]">
          {isEnterprise ? 'From €' : '€'}
          {price}
        </span>
        <span className="text-sm text-[#37255b]/60">
          / {period === 'yearly' ? 'year' : 'month'}
        </span>
      </div>

      {discount && discount > 0 && (
        <p className="text-sm text-[#FF8138] font-medium mt-1">
          Save {discount}% with annual billing
        </p>
      )}

      {isEnterprise && (
        <p className="text-sm text-[#37255b]/60 mt-1">
          Custom pricing for enterprise needs
        </p>
      )}

      <div className="h-1 w-16 bg-[#FF8138]/20 rounded-full mx-auto mt-3" />
    </div>
  );
}
