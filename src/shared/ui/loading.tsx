import { Loader2 } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

interface LoadingProps {
  className?: string;
  size?: number;
}

export function Loading({ className, size = 24 }: LoadingProps) {
  return (
    <div className={cn('flex items-center justify-center p-4', className)}>
      <Loader2 size={size} className="text-primary animate-spin" />
    </div>
  );
}
