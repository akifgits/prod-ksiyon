import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { handleApi } from './server/agent-handler.js'

function agentApi() {
  const middleware = async (req, res, next) => {
    try {
      const handled = await handleApi(req, res)
      if (!handled) next()
    } catch (error) {
      next(error)
    }
  }
  return {
    name: 'aas-agent-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

export default defineConfig({
  plugins: [react(), agentApi()],
})
