import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/shared/lib/utils';

const textVariants = cva('text-[var(--color-foreground)] transition-colors', {
  variants: {
    size: {
      default: 'text-base',
      sm: 'text-sm',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
    },
    weight: {
      default: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
    color: {
      default: 'text-[var(--color-foreground)]',
      muted: 'text-[var(--color-disabled)]',
      primary: 'text-[var(--color-primary)]',
      destructive: 'text-red-500',
    },
  },
  defaultVariants: {
    size: 'default',
    weight: 'default',
    color: 'default',
  },
});

export interface TextProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof textVariants> {
  asChild?: boolean;
  as?: React.ElementType;
}

const Text = ({
  className,
  size,
  weight,
  color,
  asChild = false,
  as: Component = 'p',
  ref,
  ...props
}: TextProps & { ref?: React.Ref<HTMLElement> }) => {
  const Comp = asChild ? Slot : Component;
  return (
    <Comp
      className={cn(textVariants({ size, weight, color, className }))}
      ref={ref}
      {...props}
    />
  );
};
Text.displayName = 'Text';

export { Text, textVariants };
