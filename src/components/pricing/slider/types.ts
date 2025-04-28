export interface CreditTier {
  credits: number;
  price: number;
  pricePerCredit: number;
}

export interface SliderBaseProps {
  tiers: CreditTier[];
}