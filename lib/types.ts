export interface Manufacturer {
  id: string
  name: string
  location: string
  area: 'okhla' | 'noida' | 'faridabad' | 'gurugram'
  verified: boolean
  established_year: number | null
  description: string | null
  certifications: string[]
  photos: string[]
  video_url?: string
  created_at: string
  capabilities?: ManufacturerCapability[]
}

export interface ManufacturerCapability {
  id: string
  manufacturer_id: string
  garment_type: string
  fabric_types: string[]
  gsm_min: number | null
  gsm_max: number | null
  finishes: string[]
  embellishments: string[]
  moq: number | null
  lead_time_min_weeks: number | null
  lead_time_max_weeks: number | null
  price_min: number | null
  price_max: number | null
  price_currency: string
  photos?: string[]
}

export interface FabricSupplier {
  id: string
  name: string
  location: string
  area: string
  verified: boolean
  description: string | null
  created_at: string
}

export interface ParsedQuery {
  garmentType: string | null
  style: string | null
  fabric: string | null
  finish: string | null
  moq: number | null
  leadTimeWeeks: number | null
  priceRange: 'low' | 'mid' | 'high' | null
  certifications: string[] | null
}

export interface ManufacturerSearchParams {
  garmentType?: string
  fabric?: string
  finish?: string
  moq?: number
  leadTimeWeeks?: number
  priceRange?: 'low' | 'mid' | 'high'
  certifications?: string[]
  area?: string[]
  sort?: 'best_match' | 'moq_asc' | 'lead_time_asc'
}

export interface EnquiryPayload {
  buyerName: string
  buyerEmail: string
  buyerPhone?: string
  manufacturerId: string
  garmentType?: string
  quantity?: number
  timelineWeeks?: number
  budgetRange?: 'low' | 'mid' | 'high'
  notes?: string
}
