interface CreditValueProps {
  credits: number;
  pricePerCredit: number;
  totalPrice: number;
  isSmall?: boolean;
}

export function CreditValue({
  credits,
  pricePerCredit,
  totalPrice,
  isSmall,
}: CreditValueProps) {
  return (
    <div className="text-center space-y-2">
      <div className="flex items-center justify-center">
        <span
          className={`${
            isSmall ? 'text-2xl' : 'text-3xl'
          } font-bold text-[#4120a9]`}
        >
          €{totalPrice}
        </span>
      </div>
      <div className="flex items-center justify-center gap-1.5 text-[#37255b]/70">
        <span className="text-sm font-medium">{credits} credits</span>
        <span className="text-xs">•</span>
        <span className="text-sm font-medium">
          €{pricePerCredit.toFixed(3)}/credit
        </span>
      </div>
    </div>
  );
}
