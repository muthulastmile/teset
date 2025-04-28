import { ServiceStatusBadge } from './ServiceStatusBadge';
import { Service } from '@/types/service';

interface ServiceCardHeaderProps {
  image: string;
  title: string;
  status: Service['status'];
}

export function ServiceCardHeader({ image, title, status }: ServiceCardHeaderProps) {
  return (
    <div className="aspect-[16/9] relative overflow-hidden">
      <img 
        src={image} 
        alt={`${title} - AI-powered architectural tool`}
        className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
      />
      <ServiceStatusBadge status={status} />
    </div>
  );
}