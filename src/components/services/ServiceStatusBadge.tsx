import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Service } from '@/types/service';
import { getStatusConfig } from './utils/statusConfig';

interface ServiceStatusBadgeProps {
  status: Service['status'];
}

export function ServiceStatusBadge({ status }: ServiceStatusBadgeProps) {
  const { color, label } = getStatusConfig(status);

  return (
    <Badge className={cn(
      "absolute top-3 right-3",
      "shadow-sm backdrop-blur-md",
      "transition-transform duration-300 ease-out",
      "group-hover:translate-y-1",
      color
    )}>
      {label}
    </Badge>
  );
}