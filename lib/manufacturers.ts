import { MOCK_MANUFACTURERS } from './mock-data'
import type { Manufacturer, ManufacturerSearchParams } from './types'

function matchesText(mfr: Manufacturer, q: string): boolean {
  const text = q.toLowerCase()
  const searchable = [
    mfr.name,
    mfr.location,
    mfr.description ?? '',
    ...(mfr.capabilities?.flatMap(c => [c.garment_type, ...c.fabric_types, ...c.finishes]) ?? []),
  ].join(' ').toLowerCase()
  return searchable.includes(text)
}

export async function searchManufacturers(params: ManufacturerSearchParams & { q?: string }): Promise<Manufacturer[]> {
  let results = [...MOCK_MANUFACTURERS]

  // Free-text search
  if (params.q) {
    results = results.filter(m => matchesText(m, params.q!))
  }

  // Structured filters — a manufacturer matches if ANY capability satisfies all applied filters
  const hasStructuredFilter = params.garmentType || params.fabric || params.finish ||
    params.moq !== undefined || params.leadTimeWeeks !== undefined || params.priceRange

  if (hasStructuredFilter) {
    results = results.filter(mfr =>
      mfr.capabilities?.some(cap => {
        if (params.garmentType && !cap.garment_type.toLowerCase().includes(params.garmentType.toLowerCase())) return false
        if (params.fabric && !cap.fabric_types.some(f => f.toLowerCase().includes(params.fabric!.toLowerCase()))) return false
        if (params.finish && !cap.finishes.some(f => f.toLowerCase().includes(params.finish!.toLowerCase()))) return false
        if (params.moq !== undefined && (cap.moq ?? Infinity) > params.moq) return false
        if (params.leadTimeWeeks !== undefined && (cap.lead_time_max_weeks ?? Infinity) > params.leadTimeWeeks) return false
        if (params.priceRange) {
          if (params.priceRange === 'low' && (cap.price_min ?? 0) > 300) return false
          if (params.priceRange === 'mid' && ((cap.price_min ?? 0) < 200 || (cap.price_max ?? 0) > 650)) return false
          if (params.priceRange === 'high' && (cap.price_min ?? 0) < 500) return false
        }
        return true
      })
    )
  }

  if (params.certifications?.length) {
    results = results.filter(m => params.certifications!.every(c => m.certifications.includes(c)))
  }

  if (params.area?.length) {
    results = results.filter(m => params.area!.includes(m.area))
  }

  // Verified first
  results.sort((a, b) => (b.verified ? 1 : 0) - (a.verified ? 1 : 0))

  return results
}

export async function getManufacturerById(id: string): Promise<Manufacturer | null> {
  return MOCK_MANUFACTURERS.find(m => m.id === id) ?? null
}

export async function getStats() {
  return { manufacturers: MOCK_MANUFACTURERS.length, suppliers: 12, brands: 1400 }
}
