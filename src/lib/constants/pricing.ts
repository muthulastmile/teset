export const DISCOVERY_PLAN = {
  monthly: {
    planName: 'basic-monthly',
    credits: 100,
    price: 19,
    savings: 0,
  },
  yearly: {
    planName: 'basic-yearly',
    credits: 100,
    price: 15,
    savings: 20, // percentage
  },
} as const;

export const CREDIT_TIERS = [
  { credits: 30, price: 9, pricePerCredit: 0.3 },
  { credits: 75, price: 19, pricePerCredit: 0.25 },
  { credits: 250, price: 45, pricePerCredit: 0.18 },
  { credits: 600, price: 99, pricePerCredit: 0.165 },
  { credits: 2000, price: 199, pricePerCredit: 0.0995 },
] as const;
