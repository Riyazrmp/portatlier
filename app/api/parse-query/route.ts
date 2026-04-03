import { parseNLQuery } from '@/lib/anthropic'

export async function POST(request: Request) {
  try {
    const { query } = await request.json()
    if (!query || typeof query !== 'string') {
      return Response.json({ error: 'Query required' }, { status: 400 })
    }
    const parsed = await parseNLQuery(query.trim())
    return Response.json(parsed)
  } catch {
    return Response.json({
      garmentType: null, style: null, fabric: null, finish: null,
      moq: null, leadTimeWeeks: null, priceRange: null, certifications: null,
    })
  }
}
