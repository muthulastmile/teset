interface PriceDisplayProps {
  price: number;
  period?: 'monthly' | 'yearly';
  discount?: number;
  isEnterprise?: boolean;
  isSmall?: boolean;
}

export function PriceDisplay({
  price,
  period,
  discount,
  isEnterprise,
  isSmall,
}: PriceDisplayProps) {
  return (
    <div className="mb-4 flex-grow flex flex-col items-center justify-center">
      <div className="flex items-center justify-center gap-1">
        <span
          className={`${
            isSmall ? 'text-lg' : 'text-3xl'
          } font-bold text-[#4120a9]`}
        >
          {isEnterprise ? 'From €' : '€'}
          {price}
        </span>
        {period && <span className="text-sm text-[#37255b]/60">/ Monthly</span>}
      </div>

      {discount && (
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
