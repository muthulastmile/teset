import { LaunchButton } from './LaunchButton';
import { Service } from '@/types/service';

interface ServiceCardFooterProps {
  status: Service['status'];
}

export function ServiceCardFooter({ status }: ServiceCardFooterProps) {
  const isDisabled = status === 'coming_soon';
  
  return (
    <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 pt-16 bg-gradient-to-t from-white via-white/95 to-transparent">
      <div className="flex items-center justify-end">
        <LaunchButton isDisabled={isDisabled} />
      </div>
    </div>
  );
}