'use client';

import { useEffect, useState } from 'react';

export function MSWProvider({ children }: { children: React.ReactNode }) {
  const [mockingEnabled, setMockingEnabled] = useState(false);

  useEffect(() => {
    async function enableMocking() {
      if (typeof window !== 'undefined') {
        const { worker } = await import('@/mocks/browser');
        await worker.start({
          onUnhandledRequest: 'bypass',
        });
        setMockingEnabled(true);
      }
    }

    enableMocking();
  }, []);

  if (!mockingEnabled) {
    return null; // or a loading spinner
  }

  return <>{children}</>;
}
