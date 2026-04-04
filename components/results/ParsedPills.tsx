'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const PILL_LABELS: Record<string, string> = {
  garmentType: 'Garment: {v}',
  style: 'Style: {v}',
  fabric: 'Fabric: {v}',
  finish: 'Finish: {v}',
  moq: 'MOQ ≤ {v} pcs',
  leadTimeWeeks: '≤ {v} weeks',
  priceRange: 'Budget: {v}',
}

export default function ParsedPills() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const pills: { key: string; label: string }[] = []

  for (const [key, template] of Object.entries(PILL_LABELS)) {
    const value = searchParams.get(key)
    if (value) {
      pills.push({ key, label: template.replace('{v}', value) })
    }
  }

  const certifications = searchParams.get('certifications')
  if (certifications) {
    certifications.split(',').filter(Boolean).forEach(cert => {
      pills.push({ key: `cert_${cert}`, label: cert })
    })
  }

  if (pills.length === 0) return null

  function removePill(key: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (key.startsWith('cert_')) {
      const cert = key.replace('cert_', '')
      const certs = (params.get('certifications') || '').split(',').filter(c => c !== cert)
      if (certs.length) params.set('certifications', certs.join(','))
      else params.delete('certifications')
    } else {
      params.delete(key)
    }
    router.push('/results?' + params.toString())
  }

  return (
    <div
      className="rounded-xl px-3 py-2.5 mb-2 flex flex-wrap gap-1.5 items-center"
      style={{ background: '#FEF3E6', border: '1px solid #F0C080' }}
    >
      <span className="text-[11px] font-medium mr-1" style={{ color: '#8A4A0A' }}>Searching for:</span>
      {pills.map(pill => (
        <span
          key={pill.key}
          className="flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
          style={{ background: '#fff', border: '1px solid #F0C080', color: '#8A4A0A' }}
        >
          {pill.label}
          <button
            onClick={() => removePill(pill.key)}
            className="text-[12px] leading-none"
            style={{ background: 'none', border: 'none', color: '#C47820', cursor: 'pointer', padding: 0 }}
          >
            ×
          </button>
        </span>
      ))}
    </div>
  )
}
