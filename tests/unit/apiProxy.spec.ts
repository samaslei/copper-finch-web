import { describe, expect, it, vi } from 'vitest'
import {
  API_KEY_HEADER,
  WEB_KEY_HEADER,
  isAllowed,
  proxyApiRequest,
  type ProxyConfig,
  type ProxyRequest,
} from '../../server/utils/apiProxy'

const WEB_KEY = 'a'.repeat(64)
const API_KEY = 'b'.repeat(64)
const config: ProxyConfig = {
  apiBase: 'https://api.example',
  webKey: WEB_KEY,
  apiKey: API_KEY,
  onVercel: true,
}

function request(overrides: Partial<ProxyRequest> = {}): ProxyRequest {
  return {
    method: 'GET',
    path: '/api/session',
    search: '?x=1',
    headers: {
      authorization: 'Bearer t',
      origin: 'https://evil.example',
      connection: 'keep-alive',
      cookie: 'site=1',
      [WEB_KEY_HEADER]: 'forged',
      [API_KEY_HEADER]: 'forged',
      'x-forwarded-for': '6.6.6.6',
    },
    clientIp: '203.0.113.9',
    ...overrides,
  }
}

function upstream(apiKey: string | null, status = 200) {
  const headers: Record<string, string> = { 'content-type': 'application/json', connection: 'close' }
  if (apiKey !== null) headers[API_KEY_HEADER] = apiKey
  return vi.fn(async () => new Response('{"data":{},"feedback":{"opCode":"SUCCESS","message":"ok"}}', { status, headers }))
}

describe('API proxy', () => {
  it('redirects routes outside the allow-list', async () => {
    const fetchImpl = upstream(API_KEY)
    const result = await proxyApiRequest(request({ method: 'DELETE' }), config, fetchImpl)
    expect(result).toEqual({ kind: 'redirect', location: '/' })
    expect(await proxyApiRequest(request({ path: '/api/admin/config' }), config, fetchImpl)).toEqual({
      kind: 'redirect',
      location: '/',
    })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('allows only listed method and path pairs', () => {
    expect(isAllowed('GET', '/api/terms')).toBe(true)
    expect(isAllowed('POST', '/api/sync/terms')).toBe(true)
    expect(isAllowed('GET', '/api/sync/counts')).toBe(true)
    expect(isAllowed('GET', '/api/admin/sync/terms')).toBe(true)
    expect(isAllowed('GET', '/api/gwa')).toBe(true)
    expect(isAllowed('POST', '/api/feedback')).toBe(true)
    const id = '0f8fad5b-d9cb-469f-a165-70867728950e'
    expect(isAllowed('GET', `/api/terms/${id}/summary`)).toBe(true)
    expect(isAllowed('GET', `/api/terms/${id}`)).toBe(true)
    expect(isAllowed('POST', `/api/work_items/${id}/complete`)).toBe(true)
    expect(isAllowed('POST', `/api/terms/${id}/summary`)).toBe(false)
    expect(isAllowed('GET', '/api/terms/not-a-uuid/summary')).toBe(false)
    expect(isAllowed('POST', '/api/terms/batch')).toBe(false)
    expect(isAllowed('PUT', '/api/sync/terms')).toBe(false)
    expect(isAllowed('GET', '/api/../secret')).toBe(false)
  })

  it('strips unsafe headers, adds the web key and X-Forwarded-For', async () => {
    const fetchImpl = upstream(API_KEY)
    await proxyApiRequest(request(), config, fetchImpl)
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit]
    const sent = init.headers as Record<string, string>

    expect(url).toBe('https://api.example/api/session?x=1')
    expect(sent.origin).toBeUndefined()
    expect(sent.connection).toBeUndefined()
    expect(sent.cookie).toBeUndefined()
    expect(sent[API_KEY_HEADER]).toBeUndefined()
    expect(sent[WEB_KEY_HEADER]).toBe(WEB_KEY)
    expect(sent['x-forwarded-for']).toBe('203.0.113.9')
    expect(sent.authorization).toBe('Bearer t')
  })

  it('passes the response on when the API key matches, without the key header', async () => {
    const result = await proxyApiRequest(request(), config, upstream(API_KEY, 201))
    expect(result.kind).toBe('response')
    if (result.kind !== 'response') return
    expect(result.status).toBe(201)
    expect(result.headers[API_KEY_HEADER]).toBeUndefined()
    expect(result.headers.connection).toBeUndefined()
  })

  it.each([
    ['missing', null],
    ['wrong', 'c'.repeat(64)],
  ])('returns 502 when the API key is %s', async (_label, key) => {
    const result = await proxyApiRequest(request(), config, upstream(key))
    expect(result).toMatchObject({ kind: 'response', status: 502 })
    if (result.kind === 'response') {
      expect(JSON.parse(result.body).feedback.message).toBe('Back-end unavailable.')
    }
  })

  it('returns the 502 envelope when the back-end cannot be reached', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError('fetch failed')
    })
    const result = await proxyApiRequest(request(), config, fetchImpl)
    expect(result.kind === 'response' && JSON.parse(result.body)).toEqual({
      data: null,
      feedback: { opCode: 'SERVICE_UNAVAILABLE', message: 'Back-end unavailable.' },
    })
  })

  it('refuses to forward on Vercel when a key is unset', async () => {
    const fetchImpl = upstream(API_KEY)
    const result = await proxyApiRequest(request(), { ...config, webKey: '' }, fetchImpl)
    expect(result).toMatchObject({ status: 502 })
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})
