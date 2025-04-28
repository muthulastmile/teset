// import { cn } from '@/lib/utils';
import { featureStyles } from './styles';

interface ServiceFeaturesProps {
  features: string[];
}

export function ServiceFeatures({ features }: ServiceFeaturesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {features.map((feature) => (
        <span key={feature} className={featureStyles}>
          {feature}
        </span>
      ))}
    </div>
  );
}
