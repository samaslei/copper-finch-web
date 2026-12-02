import { describe, expect, it, vi } from 'vitest'

vi.stubGlobal('defineEventHandler', <T>(handler: T) => handler)

describe('GET /api/health', () => {
  it('returns a lightweight health envelope', async () => {
    const { default: healthHandler } = await import('../../server/api/health.get')
    const result = (healthHandler as unknown as () => unknown)()
    expect(result).toEqual({
      data: { status: 'ok' },
      feedback: {
        opCode: 'SUCCESS',
        message: 'Web service is healthy.',
      },
    })
  })
})
