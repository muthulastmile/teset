import { Badge } from '@/components/ui/badge';

interface TrialBadgeProps {
  text: string;
}

export function TrialBadge({ text }: TrialBadgeProps) {
  return (
    <div className="absolute -top-3 right-4">
      <Badge className="bg-[#FF8138] text-white border-none">
        {text}
      </Badge>
    </div>
  );
}