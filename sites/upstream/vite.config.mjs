import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const root = import.meta.dirname

export default defineConfig({
  root,
  appType: 'mpa',
  plugins: [vue()],
  server: { port: 3002, strictPort: true },
  preview: { port: 4002, strictPort: true },
  build: {
    outDir: resolve(root, '../../dist-upstream'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        status: resolve(root, 'status/index.html'),
      },
    },
  },
})
