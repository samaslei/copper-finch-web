import { timingSafeEqual } from 'node:crypto'

export const WEB_KEY_HEADER = 'x-copper-finch-web-proxy-key'
export const API_KEY_HEADER = 'x-copper-finch-api-proxy-key'
export const UNAVAILABLE_MESSAGE = 'Back-end unavailable.'
const UPSTREAM_TIMEOUT_MS = 9000

const RESOURCE = '[a-z_]+'
const UUID = '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}'

/** Path and method pairs the browser may reach. Anything else redirects to `/`. */
export const ALLOWED_ROUTES: ReadonlyArray<{ method: string; pattern: RegExp }> = [
  { method: 'GET', pattern: /^\/api\/session$/ },
  // Sync (scoped pull, push, counts) and admin-only full sync
  { method: 'GET', pattern: /^\/api\/sync\/counts$/ },
  { method: 'GET', pattern: new RegExp(`^/api/sync/${RESOURCE}$`) },
  { method: 'POST', pattern: new RegExp(`^/api/sync/${RESOURCE}$`) },
  { method: 'GET', pattern: new RegExp(`^/api/admin/sync/${RESOURCE}$`) },
  // Feature endpoints
  { method: 'GET', pattern: new RegExp(`^/api/terms/${UUID}/summary$`) },
  { method: 'POST', pattern: new RegExp(`^/api/terms/${UUID}/set-current$`) },
  { method: 'GET', pattern: /^\/api\/gwa$/ },
  { method: 'GET', pattern: new RegExp(`^/api/subjects/${UUID}/target$`) },
  { method: 'POST', pattern: new RegExp(`^/api/subject_grades/${UUID}/resolve-inc$`) },
  { method: 'POST', pattern: new RegExp(`^/api/work_items/${UUID}/complete$`) },
  { method: 'POST', pattern: /^\/api\/feedback$/ },
  // Generated read routes
  { method: 'GET', pattern: new RegExp(`^/api/${RESOURCE}$`) },
  { method: 'GET', pattern: new RegExp(`^/api/${RESOURCE}/${UUID}$`) },
]

/** Request headers never forwarded: Origin, hop-by-hop, key headers, and site cookies. */
const DROPPED_REQUEST_HEADERS = new Set([
  'origin',
  'host',
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'proxy-connection',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-length',
  'cookie',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-proto',
  'x-real-ip',
  WEB_KEY_HEADER,
  API_KEY_HEADER,
])

const DROPPED_RESPONSE_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-length',
  'content-encoding',
  'set-cookie',
  API_KEY_HEADER,
])

export interface ProxyConfig {
  apiBase: string
  webKey: string
  apiKey: string
  onVercel: boolean
}

export interface ProxyRequest {
  method: string
  path: string
  search: string
  headers: Record<string, string | undefined>
  body?: string | Uint8Array
  clientIp?: string
}

export type ProxyResult =
  | { kind: 'redirect'; location: '/' }
  | { kind: 'response'; status: number; headers: Record<string, string>; body: string }

export function isAllowed(method: string, path: string): boolean {
  const upper = method.toUpperCase()
  return ALLOWED_ROUTES.some((route) => route.method === upper && route.pattern.test(path))
}

export function envelope(opCode: string, message: string, data: unknown = null): string {
  return JSON.stringify({ data, feedback: { opCode, message } })
}

function unavailable(): ProxyResult {
  return {
    kind: 'response',
    status: 502,
    headers: { 'content-type': 'application/json' },
    body: envelope('SERVICE_UNAVAILABLE', UNAVAILABLE_MESSAGE),
  }
}

function sameSecret(supplied: string | null, expected: string): boolean {
  if (supplied === null) return false
  const a = Buffer.from(supplied)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function proxyApiRequest(
  request: ProxyRequest,
  config: ProxyConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<ProxyResult> {
  if (!isAllowed(request.method, request.path)) {
    return { kind: 'redirect', location: '/' }
  }
  if (!config.apiBase || (config.onVercel && (!config.webKey || !config.apiKey))) {
    return unavailable()
  }

  const headers: Record<string, string> = {}
  for (const [name, value] of Object.entries(request.headers)) {
    const lower = name.toLowerCase()
    if (value !== undefined && !DROPPED_REQUEST_HEADERS.has(lower)) headers[lower] = value
  }
  if (request.clientIp) headers['x-forwarded-for'] = request.clientIp
  if (config.webKey) headers[WEB_KEY_HEADER] = config.webKey

  const target = `${config.apiBase.replace(/\/+$/, '')}${request.path}${request.search}`
  let upstream: Response
  let body: string
  try {
    upstream = await fetchImpl(target, {
      method: request.method.toUpperCase(),
      headers,
      body: request.body,
      redirect: 'manual',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
    body = await upstream.text()
  } catch {
    return unavailable()
  }

  if (config.apiKey && !sameSecret(upstream.headers.get(API_KEY_HEADER), config.apiKey)) {
    return unavailable()
  }

  const responseHeaders: Record<string, string> = {}
  upstream.headers.forEach((value, name) => {
    if (!DROPPED_RESPONSE_HEADERS.has(name.toLowerCase())) responseHeaders[name] = value
  })
  return { kind: 'response', status: upstream.status, headers: responseHeaders, body }
}
