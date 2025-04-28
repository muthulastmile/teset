import { LaunchButton } from './buttons/LaunchButton';
import { Service } from '@/types/service';

interface ServiceTitleProps {
  title: string;
  status: Service['status'];
}

export function ServiceTitle({ title, status }: ServiceTitleProps) {
  return (
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-lg font-semibold text-[#37255b]">{title}</h3>
      <LaunchButton isDisabled={status === 'coming_soon'} />
    </div>
  );
}