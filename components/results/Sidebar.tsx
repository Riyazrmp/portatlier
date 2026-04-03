'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const CERTIFICATIONS = ['GOTS', 'OEKO-TEX', 'SEDEX']
const LOCATIONS = [
  { value: 'okhla', label: 'Okhla' },
  { value: 'noida', label: 'Noida' },
  { value: 'faridabad', label: 'Faridabad' },
  { value: 'gurugram', label: 'Gurugram' },
]
const SPECIALISATIONS = [
  { value: 'cut & sew', label: 'Cut & sew' },
  { value: 'knit', label: 'Knit fabric' },
  { value: 'woven', label: 'Woven' },
]

export default function Sidebar() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const currentArea = searchParams.get('area')?.split(',') ?? []
  const currentCerts = searchParams.get('certifications')?.split(',').filter(Boolean) ?? []

  function toggle(paramKey: string, value: string, current: string[]) {
    const params = new URLSearchParams(searchParams.toString())
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    if (updated.length) params.set(paramKey, updated.join(','))
    else params.delete(paramKey)
    router.push('/results?' + params.toString())
  }

  const labelStyle = { fontSize: '12px', color: 'var(--text-secondary)' }
  const groupLabelStyle = { fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '6px' }

  return (
    <div style={{ padding: '16px', borderRight: '0.5px solid var(--border-tertiary)', background: 'var(--bg-primary)' }}>
      <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-tertiary)', marginBottom: '10px' }}>
        Refine
      </div>

      <div style={{ marginBottom: '16px' }}>
        <div style={groupLabelStyle}>Certifications</div>
        {CERTIFICATIONS.map((cert) => (
          <div key={cert} className="flex items-center gap-[6px] mb-1">
            <input
              type="checkbox"
              id={cert}
              checked={currentCerts.includes(cert)}
              onChange={() => toggle('certifications', cert, currentCerts)}
              style={{ accentColor: '#B5631A' }}
            />
            <label htmlFor={cert} style={labelStyle}>{cert}</label>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <div style={groupLabelStyle}>Location</div>
        {LOCATIONS.map((loc) => (
          <div key={loc.value} className="flex items-center gap-[6px] mb-1">
            <input
              type="checkbox"
              id={loc.value}
              checked={currentArea.includes(loc.value)}
              onChange={() => toggle('area', loc.value, currentArea)}
              style={{ accentColor: '#B5631A' }}
            />
            <label htmlFor={loc.value} style={labelStyle}>{loc.label}</label>
          </div>
        ))}
      </div>

      <div>
        <div style={groupLabelStyle}>Specialisation</div>
        {SPECIALISATIONS.map((spec) => (
          <div key={spec.value} className="flex items-center gap-[6px] mb-1">
            <input
              type="checkbox"
              id={spec.value}
              checked={searchParams.get('specialisation') === spec.value}
              onChange={() => {
                const params = new URLSearchParams(searchParams.toString())
                if (params.get('specialisation') === spec.value) params.delete('specialisation')
                else params.set('specialisation', spec.value)
                router.push('/results?' + params.toString())
              }}
              style={{ accentColor: '#B5631A' }}
            />
            <label htmlFor={spec.value} style={labelStyle}>{spec.label}</label>
          </div>
        ))}
      </div>
    </div>
  )
}
