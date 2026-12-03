import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      name: 'VueThrottleEvent',
      formats: ['es', 'cjs'],
      fileName: (format) =>
        format === 'es' ? 'vue-throttle-event.js' : 'vue-throttle-event.cjs',
    },
    rolldownOptions: {
      external: ['vue'],
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    coverage: {
      include: ['src'],
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
  },
})
