import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";

const badgeVariants = cva(
  cn(
    "inline-flex items-center text-xs font-medium transition-colors",
    styles.badge
  ),
  {
    variants: {
      variant: {
        default: "bg-[#4120a9] text-white",
        secondary: "bg-[#d6d8ff] text-[#4120a9]",
        outline: "border border-[#d6d8ff] text-[#37255b]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}

export { Badge, badgeVariants };