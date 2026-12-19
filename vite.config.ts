import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    // The design system page reads tokens from the stylesheet's text.
    css: { include: [/global\.css/] },
    setupFiles: './src/test/setup.ts',
  },
})
