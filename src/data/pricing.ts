import { PricingPlan } from '@/types/pricing';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'pay-as-you-go',
    name: 'Pay-as-you-go',
    price: null,
    description: '',
    badge: 'MOST POPULAR',
    features: [
      { text: '30 Credits', highlight: '€0.300/Credit' },
      'Ultra HD 4K Resolution',
      'Advanced Material Library',
      'Real-time Light Simulation',
      'Professional Color Grading',
      'Instant Cloud Rendering',
    ],
    buttonText: 'Get Started',
  },
  {
    id: 'discovery',
    name: 'Discovery',
    price: 19,
    description: 'Best value! Unlimited creativity all month long.',
    badge: 'START FREE TRIAL',
    trial: '2 days free trial',
    features: [
      { text: '100 Credits', highlight: '€0.190/Credit' },
      'Cinema-grade 4K Output',
      'Smart Scene Composition',
      'Advanced Style Transfer',
      'Priority Cloud Processing',
      'Unlimited Project History',
    ],
    buttonText: 'Start Free Trial',
    isRecommended: true,
  },
  {
    id: 'studio',
    name: 'Styly Studio',
    subheading: 'Beyond Design',
    price: 1000,
    description: 'Shape the future of design. Limitless possibilities.',
    features: [
      'Cinematic 8K Resolution',
      'Custom AI Model Training',
      'Dedicated Processing Queue',
      'Advanced Scene Generation',
      'Enterprise API Access',
      'White-label Solutions',
    ],
    buttonText: 'Contact Sales',
  },
];
