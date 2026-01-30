import React from 'react';

import Link, { LinkProps } from 'next/link';

import { cn } from '@/shared/lib/utils';

interface NavLinkProps extends LinkProps {
  className?: string;
  children: React.ReactNode;
}

export const NavLink = ({ className, children, ...props }: NavLinkProps) => {
  return (
    <Link className={cn(className)} {...props}>
      {children}
    </Link>
  );
};
