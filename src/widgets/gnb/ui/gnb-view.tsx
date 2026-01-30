import { LogOut } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import { NavLink } from '@/shared/ui/nav-link';

interface GNBViewProps {
  pathname: string;
  isAuth: boolean;
  navItems: { href: string; label: string; icon: React.ElementType }[];
  authItem: { href: string; label: string; icon: React.ElementType };
  onLogout: () => void;
}

export function GNBView({
  pathname,
  isAuth,
  navItems,
  authItem,
  onLogout,
}: GNBViewProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-[var(--color-background)] px-6 py-3">
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <div className="flex items-center space-x-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <NavLink
                key={`gnb-${item.href}`}
                href={item.href}
                className={cn(
                  'flex flex-col items-center space-y-1 sm:flex-row sm:space-y-0 sm:space-x-2',
                  isActive
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-disabled)] hover:text-[var(--color-foreground)]'
                )}
              >
                <Icon size={24} />
                <span className="text-xs font-medium sm:text-sm">
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>

        <div className="flex items-center space-x-6">
          <NavLink
            href={authItem.href}
            className={cn(
              'flex flex-col items-center space-y-1 sm:flex-row sm:space-y-0 sm:space-x-2',
              pathname === authItem.href
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-disabled)] hover:text-[var(--color-foreground)]'
            )}
          >
            <authItem.icon size={24} />
            <span className="text-xs font-medium sm:text-sm">
              {authItem.label}
            </span>
          </NavLink>
          {isAuth && (
            <button
              onClick={onLogout}
              className="flex flex-col items-center space-y-1 text-[var(--color-disabled)] hover:text-red-500 sm:flex-row sm:space-y-0 sm:space-x-2"
            >
              <LogOut size={24} />
              <span className="text-xs font-medium sm:text-sm">로그아웃</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
