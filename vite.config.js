import { defineConfig } from 'vite'
import define from  './vite.defs.js'
import jsconfigPaths from 'vite-jsconfig-paths'

export default defineConfig({
  plugins: [
    jsconfigPaths({ root: './' })
  ],
  define,
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './test/setup.js',
    include: ['test/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    exclude: ['test/setup.js', 'test/lib'],
    coverage: {
      provider: 'v8',
      reporter: ['html']
    },
  },
})
