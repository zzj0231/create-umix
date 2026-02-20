import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  clean: true,
  minify: false,
  banner: {
    // Shebang so the dist file runs directly as a CLI
    js: '#!/usr/bin/env node',
  },
})
