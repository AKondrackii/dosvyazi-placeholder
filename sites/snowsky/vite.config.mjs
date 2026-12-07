import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const root = import.meta.dirname

export default defineConfig({
  root,
  appType: 'mpa',
  plugins: [vue()],
  server: { port: 3001, strictPort: true },
  preview: { port: 4001, strictPort: true },
  build: {
    outDir: resolve(root, '../../dist-snowsky'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        catalog: resolve(root, 'catalog/index.html'),
      },
    },
  },
})
