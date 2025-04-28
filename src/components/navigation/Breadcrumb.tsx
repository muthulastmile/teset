import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 mb-8 text-sm">
      {items.map((item, index) => (
        <div key={item.href} className="flex items-center">
          {index > 0 && (
            <ChevronRight className="h-4 w-4 mx-2 text-[#37255b]/40" />
          )}
          <a 
            href={item.href}
            className={cn(
              "text-[#37255b]/60 hover:text-[#4120a9]",
              index === items.length - 1 && "text-[#37255b] pointer-events-none"
            )}
          >
            {item.label}
          </a>
        </div>
      ))}
    </nav>
  );
}