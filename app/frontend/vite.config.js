import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const serveHukumAtRoot = (filePath) => (req, res, next) => {
  const urlPath = (req.url || '/').split('?')[0]
  if ((req.method === 'GET' || req.method === 'HEAD') && urlPath === '/') {
    fs.readFile(filePath, (err, html) => {
      if (err) return next(err)
      res.statusCode = 200
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      if (req.method === 'HEAD') return res.end()
      res.end(html)
    })
    return
  }
  next()
}

const hukumLandingPlugin = () => ({
  name: 'hukum-landing',
  configureServer(server) {
    server.middlewares.use(serveHukumAtRoot(path.resolve(__dirname, 'public/hukum.html')))
  },
  configurePreviewServer(server) {
    server.middlewares.use(serveHukumAtRoot(path.resolve(__dirname, 'dist/hukum.html')))
  }
})

export default defineConfig({
  plugins: [hukumLandingPlugin(), react()],
  optimizeDeps: {
    entries: ['index.html']
  },
  css: {
    postcss: './postcss.config.js' // ✅ This is correct
  },
  server: {
    port: 3080,
    strictPort: true,
    historyApiFallback: true       // ✅ This must be outside of css
  }
})
