import test from 'node:test'
import assert from 'node:assert/strict'
import api from '../api/gold-price.ts'
const request = new Request('http://localhost/api/gold-price')
test('gold rate normalization and unavailable responses', async (t) => {
  delete process.env.ARZDIGITAL_API_KEY
  delete process.env.GOLD_API
  assert.equal((await api.fetch(request)).status, 503)
  process.env.ARZDIGITAL_API_KEY = 'fixture'
  const item = { price_irt: 12345, updated_at: '2026-01-01T10:00:00.000Z' }
  const upstream = () => Response.json({ data: { 'gold-gerami-18': item } })
  const mock = t.mock.method(globalThis, 'fetch', upstream)
  const result = await api.fetch(request)
  assert.match(result.headers.get('Vercel-CDN-Cache-Control'), /s-maxage/)
  assert.deepEqual(await result.json(), {
    priceToman: 12345,
    updatedAt: item.updated_at,
    source: 'arzdigital',
  })
  item.updated_at = 'invalid'
  for (const fn of [
    upstream,
    () => Response.json({}),
    () => new Response(null, { status: 401 }),
    () => new Response(null, { status: 429 }),
    () => {
      throw new DOMException('timeout', 'TimeoutError')
    },
    () => {
      throw Error('offline')
    },
  ]) {
    mock.mock.mockImplementation(fn)
    const error = await api.fetch(request)
    assert.equal(error.status, 502)
    assert.equal(error.headers.get('Cache-Control'), 'no-store')
  }
})
