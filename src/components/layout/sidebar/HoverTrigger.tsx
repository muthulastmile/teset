// import { cn } from '@/lib/utils';
import { triggerStyles } from "./styles";

interface HoverTriggerProps {
  onHover: () => void;
  isTouchDevice?: boolean;
}

export function HoverTrigger({ onHover }: HoverTriggerProps) {
  // if (isTouchDevice) return null;

  return (
    <div
      className={triggerStyles}
      onMouseEnter={onHover}
      onClick={onHover}
      role="presentation"
      aria-hidden="true"
    >
      <div className="absolute inset-y-0 right-0 w-0.5 bg-white/5" />
    </div>
  );
}
