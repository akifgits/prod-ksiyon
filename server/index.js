import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { handleApi } from './agent-handler.js'

const root = path.resolve('dist')
const port = Number(process.env.PORT || 4173)

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
}

http
  .createServer(async (req, res) => {
    if (await handleApi(req, res)) return

    const url = decodeURIComponent((req.url || '/').split('?')[0])
    let file = path.resolve(root, `.${url}`)
    if (!file.startsWith(root)) {
      res.statusCode = 403
      res.end()
      return
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      file = path.join(root, 'index.html')
    }
    res.setHeader('content-type', types[path.extname(file)] || 'application/octet-stream')
    fs.createReadStream(file).pipe(res)
  })
  .listen(port, () => {
    console.log(`AAS hazır: http://localhost:${port}`)
  })
