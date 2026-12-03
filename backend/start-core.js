import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicPort = process.env.PORT || '3000'
const heapLimitMb = process.env.CORE_MAX_OLD_SPACE_SIZE || '128'

const baseNodeOptions = process.env.NODE_OPTIONS || ''
const boundedNodeOptions = baseNodeOptions.includes('--max-old-space-size')
  ? baseNodeOptions
  : `${baseNodeOptions} --max-old-space-size=${heapLimitMb}`.trim()

const internalEnv = {
  AUTH_SERVICE: process.env.AUTH_SERVICE || 'http://127.0.0.1:8001',
  PROJECT_SERVICE: process.env.PROJECT_SERVICE || 'http://127.0.0.1:8002',
  MANAGEMENT_SERVICE: process.env.MANAGEMENT_SERVICE || 'http://127.0.0.1:8003',
  AI_SERVICE: process.env.AI_SERVICE || 'http://127.0.0.1:8004',
  TERMINAL_SERVICE: process.env.TERMINAL_SERVICE || 'http://127.0.0.1:8005',
  PAYMENT_SERVICE: process.env.PAYMENT_SERVICE || 'http://127.0.0.1:8006',
  PAYMENT_SERVICE_URL: process.env.PAYMENT_SERVICE_URL || 'http://127.0.0.1:8006',
  MANAGMENT_SERVICE_URL: process.env.MANAGMENT_SERVICE_URL || 'http://127.0.0.1:8003',
}

const services = [
  { name: 'auth', cwd: path.join(__dirname, 'services', 'auth'), port: '8001' },
  { name: 'project', cwd: path.join(__dirname, 'services', 'project'), port: '8002' },
  { name: 'management', cwd: path.join(__dirname, 'services', 'management'), port: '8003' },
  { name: 'ai', cwd: path.join(__dirname, 'services', 'AI'), port: '8004' },
  { name: 'payment', cwd: path.join(__dirname, 'services', 'payment'), port: '8006' },
  { name: 'gateway', cwd: path.join(__dirname, 'gateway'), port: publicPort },
]

const children = new Map()
let shuttingDown = false

function pipeLines(stream, prefix, isError = false) {
  let buffer = ''
  stream.on('data', (chunk) => {
    buffer += chunk.toString()
    const lines = buffer.split(/\r?\n/)
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      if (!line) continue
      const target = isError ? console.error : console.log
      target(`[${prefix}] ${line}`)
    }
  })
}

function startService(svc, attempt = 0) {
  if (shuttingDown) return

  const child = spawn(process.execPath, ['index.js'], {
    cwd: svc.cwd,
    env: {
      ...process.env,
      ...internalEnv,
      PORT: svc.port,
      NODE_OPTIONS: boundedNodeOptions,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  children.set(svc.name, child)
  pipeLines(child.stdout, svc.name, false)
  pipeLines(child.stderr, svc.name, true)

  child.on('exit', (code, signal) => {
    children.delete(svc.name)
    if (shuttingDown) return

    const delayMs = Math.min(2000 * Math.pow(2, Math.min(attempt, 4)), 30000)
    console.error(`[${svc.name}] exited (code=${code}, signal=${signal}); restarting in ${delayMs}ms`)
    setTimeout(() => startService(svc, attempt + 1), delayMs)
  })
}

for (const svc of services) {
  startService(svc)
}

function shutdown(signal) {
  if (shuttingDown) return
  shuttingDown = true
  console.log(`[core] received ${signal}, stopping all services...`)
  for (const child of children.values()) {
    child.kill('SIGTERM')
  }
  setTimeout(() => process.exit(0), 2000).unref()
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
