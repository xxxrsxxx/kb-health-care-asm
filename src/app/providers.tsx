'use client';

import { useState } from 'react';

import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            gcTime: 1000 * 60 * 60 * 24, // 24 hours
          },
        },
      })
  );

  const [persister] = useState(() => {
    if (typeof window !== 'undefined') {
      return createSyncStoragePersister({
        storage: window.localStorage,
      });
    }
    return undefined;
  });

  if (!persister) {
    // Fallback during SSR (though this component is 'use client', window might be undefined initially)
    // With 'use client' and 'useState' lazy init, this typically runs on client.
    // But simply, we can just return plain provider if persister isn't ready, OR usually persist provider handles optional persister?
    // Actually, persistQueryClientOptions requires persister.
    // If window is undefined (server), we'll skip persistence logic typically.
    // But for safe SSR:
    return (
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister: createSyncStoragePersister({ storage: undefined }),
        }} // Dummy or wait?
      >
        {children}
        <ReactQueryDevtools initialIsOpen={false} />
      </PersistQueryClientProvider>
    );
    // Actually, cleaner way for Next.js:
  }

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister }}
    >
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </PersistQueryClientProvider>
  );
}
