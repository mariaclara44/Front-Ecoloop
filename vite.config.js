import react from '@vitejs/plugin-react'
import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), '')
  const apiBaseUrl = (env.API_BASE_URL || 'https://ecoloop-api-cknn.onrender.com').replace(/\/+$/, '')
  const apiKey = env.API_KEY || env.VITE_API_KEY

  return {
    devtools: {
      apply: 'serve',
    },
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: apiBaseUrl,
          changeOrigin: true,
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyRequest) => {
              if (apiKey) {
                proxyRequest.setHeader('x-api-key', apiKey)
              }
            })
          },
        },
      },
    },
  }
})
