import { getManufacturerById } from '@/lib/manufacturers'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const manufacturer = await getManufacturerById(id)
  if (!manufacturer) {
    return Response.json({ error: 'Not found' }, { status: 404 })
  }
  return Response.json(manufacturer)
}
