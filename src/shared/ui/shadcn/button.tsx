import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

export const Button = ({ className, ...props }: ComponentProps<'button'>) => (
  <button
    className={cn(
      'inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
      className,
    )}
    {...props}
  />
);
