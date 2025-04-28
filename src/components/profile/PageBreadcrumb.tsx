import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export function PageBreadcrumb() {
  return (
    <Breadcrumb 
      items={[
        { label: 'Home', href: '/' },
        { label: 'Settings', href: '/settings' },
        { label: 'Profile', href: '/settings/profile' }
      ]} 
    />
  );
}