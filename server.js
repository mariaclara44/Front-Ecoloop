import { Buffer } from 'node:buffer'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import process from 'node:process'

const apiBaseUrl = (process.env.API_BASE_URL || 'https://ecoloop-api-cknn.onrender.com').replace(/\/+$/, '')
const apiOrigin = new URL(apiBaseUrl).origin
const apiKey = process.env.API_KEY || process.env.VITE_API_KEY
const port = Number(process.env.PORT || 3000)
const distDirectory = resolve(fileURLToPath(new URL('.', import.meta.url)), 'dist')
const allowedApiMethods = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'])
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

if (!apiKey) {
  throw new Error('Configure API_KEY ou VITE_API_KEY como variável de ambiente server-side.')
}

function responderJson(response, status, message) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end(JSON.stringify({ error: message }))
}

async function lerCorpo(request) {
  const partes = []
  let tamanho = 0

  for await (const parte of request) {
    tamanho += parte.length
    if (tamanho > 1024 * 1024) {
      const erro = new Error('O corpo da requisição excede 1 MB.')
      erro.status = 413
      throw erro
    }
    partes.push(parte)
  }

  return Buffer.concat(partes)
}

async function encaminharApi(request, response) {
  if (!allowedApiMethods.has(request.method)) {
    response.setHeader('Allow', [...allowedApiMethods].join(', '))
    responderJson(response, 405, 'Método não permitido.')
    return
  }

  const url = new URL(request.url, apiBaseUrl)
  if (url.origin !== apiOrigin || !url.pathname.startsWith('/api/')) {
    responderJson(response, 400, 'Rota de API inválida.')
    return
  }

  try {
    const body = ['GET', 'HEAD'].includes(request.method)
      ? undefined
      : await lerCorpo(request)
    const headers = {
      Accept: request.headers.accept || 'application/json',
      'x-api-key': apiKey,
    }
    if (request.headers['content-type']) {
      headers['content-type'] = request.headers['content-type']
    }

    const apiResponse = await fetch(url, {
      method: request.method,
      headers,
      body,
    })
    const responseHeaders = { 'Cache-Control': 'no-store' }
    const contentType = apiResponse.headers.get('content-type')
    if (contentType) responseHeaders['Content-Type'] = contentType

    response.writeHead(apiResponse.status, responseHeaders)
    response.end(request.method === 'HEAD' ? undefined : Buffer.from(await apiResponse.arrayBuffer()))
  } catch (erro) {
    if (erro.status === 413) {
      responderJson(response, erro.status, erro.message)
      return
    }
    console.error('Falha ao encaminhar requisição à API:', erro.message)
    responderJson(response, 502, 'Não foi possível conectar à API EcoLoop.')
  }
}

async function servirFront(request, response, pathname) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.setHeader('Allow', 'GET, HEAD')
    responderJson(response, 405, 'Método não permitido.')
    return
  }

  let caminho
  try {
    caminho = decodeURIComponent(pathname)
  } catch {
    responderJson(response, 400, 'Caminho inválido.')
    return
  }

  let arquivo = resolve(distDirectory, `.${caminho}`)
  if (arquivo !== distDirectory && !arquivo.startsWith(`${distDirectory}${sep}`)) {
    responderJson(response, 403, 'Acesso negado.')
    return
  }

  let conteudo
  try {
    const informacoes = await stat(arquivo)
    if (!informacoes.isFile()) throw new Error('Not a file')
    conteudo = await readFile(arquivo)
  } catch {
    if (extname(caminho)) {
      responderJson(response, 404, 'Arquivo não encontrado.')
      return
    }
    arquivo = resolve(distDirectory, 'index.html')
    try {
      conteudo = await readFile(arquivo)
    } catch (erro) {
      console.error('Arquivos de produção ausentes:', erro.message)
      responderJson(response, 500, 'Os arquivos do frontend não estão disponíveis.')
      return
    }
  }

  response.writeHead(200, {
    'Content-Type': contentTypes[extname(arquivo)] || 'application/octet-stream',
    'Cache-Control': arquivo.endsWith('index.html') ? 'no-cache' : 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(request.method === 'HEAD' ? undefined : conteudo)
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || '/', 'http://localhost').pathname

  if (pathname === '/healthz') {
    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
    response.end('ok')
    return
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    await encaminharApi(request, response)
    return
  }

  await servirFront(request, response, pathname)
})

server.listen(port, '0.0.0.0', () => {
  console.log(`EcoLoop frontend e proxy disponíveis na porta ${port}.`)
})
