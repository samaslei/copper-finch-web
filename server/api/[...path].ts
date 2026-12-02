import { proxyApiRequest } from '../utils/apiProxy'

/** Same-origin /api/* proxy to the Copper Finch back-end. Browsers never call it directly. */
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const url = getRequestURL(event)
  const method = event.method
  const body = method === 'GET' || method === 'HEAD' ? undefined : await readRawBody(event, false)

  const result = await proxyApiRequest(
    {
      method,
      path: url.pathname,
      search: url.search,
      headers: getRequestHeaders(event),
      body: body ?? undefined,
      clientIp: getRequestIP(event, { xForwardedFor: true }),
    },
    {
      apiBase: config.copperFinchApiBase,
      webKey: config.copperFinchWebProxyKey,
      apiKey: config.copperFinchApiProxyKey,
      onVercel: Boolean(process.env.VERCEL_ENV),
    },
  )

  if (result.kind === 'redirect') {
    return sendRedirect(event, result.location, 302)
  }
  setResponseStatus(event, result.status)
  for (const [name, value] of Object.entries(result.headers)) {
    setResponseHeader(event, name, value)
  }
  return result.body
})
