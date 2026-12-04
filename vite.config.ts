/// <reference types='vitest' />
/// <reference types='vite/client' />

import { defineConfig } from 'vite';
// import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // base: import.meta.env.VITE_BASE_URL || '/',
  base: (import.meta.env.VITE_BASE_URL || '/1307951-six-cities-3/').replace(/\/$/, ''),,
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
});
