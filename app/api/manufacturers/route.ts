import { searchManufacturers } from '@/lib/manufacturers'
import type { ManufacturerSearchParams } from '@/lib/types'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const sp = url.searchParams

  const params: ManufacturerSearchParams = {
    garmentType: sp.get('garmentType') ?? undefined,
    fabric: sp.get('fabric') ?? undefined,
    finish: sp.get('finish') ?? undefined,
    moq: sp.get('moq') ? parseInt(sp.get('moq')!) : undefined,
    leadTimeWeeks: sp.get('leadTimeWeeks') ? parseInt(sp.get('leadTimeWeeks')!) : undefined,
    priceRange: (sp.get('priceRange') as ManufacturerSearchParams['priceRange']) ?? undefined,
    certifications: sp.get('certifications')?.split(',').filter(Boolean),
    area: sp.get('area')?.split(',').filter(Boolean),
  }

  const manufacturers = await searchManufacturers(params)
  return Response.json(manufacturers)
}
