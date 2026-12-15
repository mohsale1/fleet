import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { mercurDashboardPlugin } = require('@mercurjs/dashboard-sdk/vite')

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backendUrl =
    env.VITE_MERCUR_BACKEND_URL ||
    env.MERCUR_BACKEND_URL ||
    'http://localhost:9000'

  return {
    base: '/dashboard',
    plugins: [
      react(),
      mercurDashboardPlugin({
        medusaConfigPath: '../../packages/api/medusa-config.ts',
        backendUrl,
      }),
      {
        name: 'override-medusa-globals',
        config() {
          return {
            define: {
              __BASE__: JSON.stringify('/dashboard'),
              __BACKEND_URL__: JSON.stringify(backendUrl),
              __AUTH_TYPE__: JSON.stringify('session'),
              __JWT_TOKEN_STORAGE_KEY__: JSON.stringify('medusa_auth_token'),
              __STOREFRONT_URL__: JSON.stringify('http://localhost:3000'),
              __MAX_UPLOAD_FILE_SIZE__: JSON.stringify(10485760),
              __LOCALE__: JSON.stringify('en'),
              __FLAGS__: JSON.stringify({
                analytics: false,
                view_configurations: true,
                rbac: true,
                MEDUSA_FF_RBAC: true,
              }),
            },
          }
        },
      },
    ],
  }
})
