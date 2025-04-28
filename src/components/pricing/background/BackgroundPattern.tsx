import { cn } from '@/lib/utils';

export function BackgroundPattern() {
  return (
    <div className="absolute inset-0 opacity-[0.015]">
      <div className={cn(
        "absolute inset-0",
        "bg-[linear-gradient(to_right,#4120a9_1px,transparent_1px),linear-gradient(to_bottom,#4120a9_1px,transparent_1px)]",
        "bg-[size:4rem_4rem]",
        "transform -skew-y-[12deg] scale-150",
        "[mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)]"
      )} />
    </div>
  );
}