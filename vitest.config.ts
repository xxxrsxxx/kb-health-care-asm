import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: './src/shared/config/setup-tests.ts',
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['e2e/**/*', 'node_modules/**/*'],
  },
});
