export interface PricingFeature {
  text: string;
  highlight?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  features: (string | PricingFeature)[];
  buttonText: string;
  price?: number | null;
  badge?: string;
  trial?: string;
  subheading?: string;
  isRecommended?: boolean;
}
