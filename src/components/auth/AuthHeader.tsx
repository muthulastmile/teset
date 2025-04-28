import { cn } from '@/lib/utils';
import { typography } from '@/lib/constants/typography';

interface AuthHeaderProps {
  title: string;
  description: string;
}

export function AuthHeader({ title, description }: AuthHeaderProps) {
  return (
    <div className="text-center mb-8">
      <h1 className={cn(typography.heading.primary, "mb-2")}>
        {title}
      </h1>
      <p className={typography.body.large}>
        {description}
      </p>
    </div>
  );
}