import { useState, useEffect } from 'react';
import { Service } from '@/types/service';
import { ServiceApi } from '@/services/api/serviceApi';

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setIsLoading(true);
        const data = await ServiceApi.getServices();
        setServices(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch services'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  return {
    services,
    isLoading,
    error,
  };
}