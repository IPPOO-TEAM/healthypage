import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    environment: 'node',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      reporter: ['text', 'html'],
      include: ['src/app/components/**/*.{ts,tsx}'],
      exclude: ['**/*.test.*', '**/*.spec.*', '**/figma/**', '**/ui/**'],
    },
  },
});
