const failure = (status: number) =>
  Response.json(
    { error: 'unavailable' },
    { status, headers: { 'Cache-Control': 'no-store' } },
  )
export default {
  async fetch(request: Request) {
    if (request.method !== 'GET') return failure(405)
    const key = process.env.ARZDIGITAL_API_KEY || process.env.GOLD_API
    if (!key) return failure(503)
    try {
      const upstream = await fetch(
        'https://api.arzdigital.com/v1/prices?slugs=gold-gerami-18',
        {
          headers: { 'X-API-Key': key },
          redirect: 'error',
          signal: AbortSignal.timeout(6000),
        },
      )
      if (upstream.status !== 200) return failure(502)
      const payload = (await upstream.json()) as {
        data?: Record<string, { price_irt?: number; updated_at?: string }>
      }
      const item = payload?.data?.['gold-gerami-18']
      const price = item?.price_irt
      const updated = item?.updated_at
      if (
        typeof price !== 'number' ||
        !Number.isFinite(price) ||
        price < 1 ||
        price > Number.MAX_SAFE_INTEGER ||
        typeof updated !== 'string' ||
        !/^\d{4}-\d\d-\d\dT/.test(updated) ||
        !Number.isFinite(Date.parse(updated)) ||
        Date.parse(updated) > Date.now() + 60000
      )
        return failure(502)
      const ttl = Number(process.env.GOLD_TTL_SECONDS)
      const seconds = Number.isInteger(ttl) && ttl >= 600 ? ttl : 900
      return Response.json(
        {
          priceToman: Math.round(price),
          updatedAt: new Date(updated).toISOString(),
          source: 'arzdigital',
        },
        {
          headers: {
            'Cache-Control': 'public, max-age=60',
            'Vercel-CDN-Cache-Control': `s-maxage=${seconds}, stale-while-revalidate=300`,
          },
        },
      )
    } catch {
      return failure(502)
    }
  },
}
