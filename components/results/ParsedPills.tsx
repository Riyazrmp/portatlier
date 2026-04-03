'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const PILL_LABELS: Record<string, string> = {
  garmentType: 'Garment',
  style: 'Style',
  fabric: 'Fabric',
  finish: 'Finish',
  moq: 'MOQ ≤ {v} pcs',
  leadTimeWeeks: 'Lead time ≤ {v} wks',
  priceRange: 'Budget',
}

export default function ParsedPills() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const pills: { key: string; label: string; value: string }[] = []

  for (const [key, template] of Object.entries(PILL_LABELS)) {
    const value = searchParams.get(key)
    if (value) {
      pills.push({
        key,
        label: template.includes('{v}') ? template.replace('{v}', value) : `${template}: ${value}`,
        value,
      })
    }
  }

  const certifications = searchParams.get('certifications')
  if (certifications) {
    certifications.split(',').forEach((cert) => {
      pills.push({ key: `cert_${cert}`, label: cert, value: cert })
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
    <div style={{ background: '#FEF3E6', border: '0.5px solid #F0C080', borderRadius: '8px', padding: '10px 14px', marginBottom: '12px' }}>
      <div style={{ fontSize: '10px', color: '#8A4A0A', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>
        We understood your request as
      </div>
      <div className="flex gap-[6px] flex-wrap">
        {pills.map((pill) => (
          <span
            key={pill.key}
            style={{
              background: '#fff',
              border: '0.5px solid #F0C080',
              borderRadius: '20px',
              padding: '3px 10px',
              fontSize: '11px',
              color: '#8A4A0A',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {pill.label}
            <button
              onClick={() => removePill(pill.key)}
              style={{ cursor: 'pointer', fontSize: '10px', color: '#C47820', background: 'none', border: 'none', padding: 0, lineHeight: 1 }}
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}
