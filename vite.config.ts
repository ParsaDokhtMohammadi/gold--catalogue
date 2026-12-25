import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Connect } from 'vite'
import gold from './api/gold-price.ts'

export default defineConfig(({ mode }) => {
  Object.assign(
    process.env,
    loadEnv(mode, process.cwd(), ['GOLD_', 'ARZDIGITAL_']),
  )
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const host =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      : process.env.VERCEL_URL
  const origin = env.VITE_SITE_URL || (host ? 'https://' + host : '')
  const index =
    !!origin &&
    process.env.VERCEL_ENV !== 'preview' &&
    (env.VITE_INDEX ?? String(process.env.VERCEL_ENV === 'production')) ===
      'true'
  let cached: Response | undefined
  let expires = 0
  const middleware: Connect.NextHandleFunction = async (req, res) => {
    if (!cached || Date.now() > expires || req.method !== 'GET') {
      const result = await gold.fetch(
        new Request('http://localhost/api/gold-price', { method: req.method }),
      )
      if (result.ok) {
        cached = result.clone()
        expires = Date.now() + 900000
      }
      res.statusCode = result.status
      res.setHeader('Content-Type', 'application/json')
      res.end(await result.text())
      return
    }
    res.setHeader('Content-Type', 'application/json')
    res.end(await cached.clone().text())
  }
  return {
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(
        origin ? new URL(origin).origin : '',
      ),
      'import.meta.env.VITE_INDEX': JSON.stringify(index ? 'true' : 'false'),
    },
    plugins: [
      react(),
      tailwind(),
      {
        name: 'local-gold',
        configureServer(server) {
          server.middlewares.use('/api/gold-price', middleware)
        },
        configurePreviewServer(server) {
          server.middlewares.use('/api/gold-price', middleware)
        },
      },
    ],
  }
})
