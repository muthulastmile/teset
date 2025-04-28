// import { cn } from '@/lib/utils';

interface CardHeaderProps {
  title: string;
  subheading?: string;
  description: string;
}

export function CardHeader({
  title,
  subheading,
  description,
}: CardHeaderProps) {
  return (
    <div className="text-center">
      <h3 className="text-xl font-semibold text-[#37255b] mb-2">{title}</h3>
      {subheading && (
        <p className="text-lg text-[#FF8138] font-medium mb-2">{subheading}</p>
      )}
      <p className="text-[#37255b]/70 text-sm min-h-[40px]">{description}</p>
    </div>
  );
}
