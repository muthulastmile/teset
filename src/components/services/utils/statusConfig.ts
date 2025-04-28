import { Service } from '@/types/service';

interface StatusConfig {
  color: string;
  label: string;
}

export function getStatusConfig(status: Service['status']): StatusConfig {
  const configs: Record<Service['status'], StatusConfig> = {
    available: {
      color: 'bg-emerald-100 text-emerald-700',
      label: 'Available'
    },
    beta: {
      color: 'bg-blue-100 text-blue-700',
      label: 'Beta'
    },
    coming_soon: {
      color: 'bg-amber-100 text-amber-700',
      label: 'Coming Soon'
    }
  };

  return configs[status];
}