'use client';

import { useGNB } from '../model/use-gnb';
import { GNBView } from './gnb-view';

export function GNB() {
  const { pathname, isAuth, navItems, authItem, handleLogout } = useGNB();

  return (
    <GNBView
      pathname={pathname}
      isAuth={isAuth}
      navItems={navItems}
      authItem={authItem}
      onLogout={handleLogout}
    />
  );
}
