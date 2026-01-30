import { server } from '@/mocks/server';
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { apiClient } from '@/shared/api/client';

// Force absolute URL for happy-dom/jsdom environment
apiClient.defaults.baseURL = 'http://localhost:3000/api';

// MSW Server Setup
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  cleanup();
});
afterAll(() => server.close());
