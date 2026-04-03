export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { buyerName, buyerEmail, manufacturerId } = body

    if (!buyerName || !buyerEmail || !manufacturerId) {
      return Response.json({ error: 'Name, email, and manufacturer are required' }, { status: 400 })
    }

    // Mock: log the enquiry and return success
    console.log('[Enquiry]', { buyerName, buyerEmail, manufacturerId, ...body })

    return Response.json({ id: crypto.randomUUID(), created_at: new Date().toISOString() })
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }
}
