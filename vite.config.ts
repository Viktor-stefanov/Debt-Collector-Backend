import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Docker Desktop on macOS does not forward inotify events into the container,
    // so the watcher has to poll there. Off by default to keep host dev cheap.
    watch: process.env.VITE_USE_POLLING
      ? { usePolling: true, interval: 200 }
      : undefined,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
