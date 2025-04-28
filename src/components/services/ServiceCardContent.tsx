import { ServiceFeatures } from './features/ServiceFeatures';
import { ServiceTitle } from './ServiceTitle';
import { Service } from '@/types/service';

interface ServiceCardContentProps {
  title: string;
  description: string;
  features: string[];
  status: Service['status'];
}

export function ServiceCardContent({ 
  title, 
  description, 
  features,
  status
}: ServiceCardContentProps) {
  return (
    <div className="p-6">
      <ServiceTitle title={title} status={status} />
      <p className="text-[#37255b]/70 text-sm leading-relaxed mb-4">{description}</p>
      <ServiceFeatures features={features} />
    </div>
  );
}