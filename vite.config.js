import process from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { POST } from './src/api/telegram.js'

function telegramApi(env) {
  function middleware(req, res) {
    if (req.method !== 'POST') {
      res.statusCode = 405
      res.setHeader('Allow', 'POST')
      res.end()
      return
    }

    let body = ''
    req.setEncoding('utf8')
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', async () => {
      try {
        const request = new Request('http://localhost/api/telegram', {
          method: 'POST',
          headers: { 'Content-Type': req.headers['content-type'] || 'application/json' },
          body,
        })
        const response = await POST(request, env)
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      } catch (error) {
        console.error('Telegram API request failed:', error)
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Telegram request failed' }))
      }
    })
  }

  return {
    name: 'telegram-api',
    configureServer(server) {
      server.middlewares.use('/api/telegram', middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/telegram', middleware)
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [
    telegramApi(loadEnv(mode, process.cwd(), '')),
    react(),
    tailwindcss(),
  ],
}))
