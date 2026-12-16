import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const backendUpstream = process.env.BACKEND_UPSTREAM ?? 'http://127.0.0.1:8080'

function readPort(value: string | undefined, fallback: number): number {
  const port = Number(value ?? fallback)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return fallback
  }
  return port
}

const frontendPort = readPort(process.env.FRONTEND_PORT, 3000)
const listenPort = readPort(process.env.VITE_LISTEN_PORT, frontendPort)
const hmrClientPort = process.env.VITE_HMR_CLIENT_PORT
  ? readPort(process.env.VITE_HMR_CLIENT_PORT, listenPort)
  : undefined
const usePolling = process.env.CHOKIDAR_USEPOLLING === 'true'

const proxy = {
  '/desafio': {
    target: backendUpstream,
    changeOrigin: true,
  },
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: process.env.VITE_HOST ?? '127.0.0.1',
    port: listenPort,
    strictPort: true,
    watch: usePolling ? { usePolling: true, interval: 300 } : undefined,
    ws: hmrClientPort ? { clientPort: hmrClientPort } : undefined,
    proxy,
  },
  preview: {
    host: '127.0.0.1',
    port: frontendPort,
    strictPort: true,
    proxy,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
