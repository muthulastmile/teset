import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { styles } from '@/lib/constants/styles';

const buttonVariants = cva(
  cn(
    'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors',
    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4120a9]',
    'disabled:pointer-events-none disabled:opacity-50',
    styles.buttonBase
  ),
  {
    variants: {
      variant: {
        default: 'bg-[#4120a9] text-white hover:bg-[#4120a9]/90',
        secondary: 'bg-[#fa6f40] text-white hover:bg-[#fa6f40]/90',
        ghost: 'hover:bg-[#d6d8ff]/20',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 px-3',
        lg: 'h-10 px-8',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants };
