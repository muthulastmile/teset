import { Service } from '@/types/service';
import { cn } from '@/lib/utils';
import { ServiceCardHeader } from './ServiceCardHeader';
import { ServiceCardContent } from './ServiceCardContent';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { updateState } from "@/store/generationStateSlice";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleClick = (templateKey: string) => {
    dispatch(updateState({ template: templateKey }));
    return navigate('/design-studio');
  }
  return (
    <div
      className={cn(
        'bg-white cursor-pointer rounded-xl border border-[#d6d8ff] overflow-hidden',
        'transition-all duration-300 ease-out',
        'hover:shadow-xl hover:shadow-[#4120a9]/5',
        'hover:border-[#4120a9]/20',
        'group relative'
      )}
      onClick={() => {
        if(service.templateKey) {
          handleClick(service.templateKey);
        }
      }}
    >
      <ServiceCardHeader
        image={service.image}
        title={service.title}
        status={service.status}
      />
      <ServiceCardContent
        title={service.title}
        description={service.description}
        features={service.features}
        status={service.status}
      />
    </div>
  );
}
