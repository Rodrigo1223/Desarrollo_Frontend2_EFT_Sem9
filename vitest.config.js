import { defineConfig, mergeConfig } from 'vite';
import viteConfig from './vite.config.js';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/setupTests.js',
      coverage: {
        provider: 'v8',
        reporter: ['text', 'lcov', 'html'],
        include: ['src/**/*.{js,jsx}'],
        exclude: [
          'src/main.jsx',
          'src/setupTests.js',
          'src/mocks/**',
          'src/**/*.test.{js,jsx}',
          'src/**/*.spec.{js,jsx}',
          'src/**/__tests__/**',
          'src/assets/**',
        ],
        thresholds: {
          statements: 90,
          functions: 90,
          lines: 90,
          branches: 80,
        },
      },
    },
  })
);
