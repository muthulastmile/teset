import { cn } from '@/lib/utils';

interface ServiceFeaturesProps {
  features: string[];
}

export function ServiceFeatures({ features }: ServiceFeaturesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {features.map((feature) => (
        <span 
          key={feature}
          className={cn(
            "text-xs px-2 py-1 rounded",
            "text-[#37255b]/60 bg-[#d6d8ff]/20",
            "transition-colors duration-200",
            "group-hover:bg-[#d6d8ff]/30"
          )}
        >
          {feature}
        </span>
      ))}
    </div>
  );
}