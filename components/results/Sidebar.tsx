'use client'

import { useState } from 'react'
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
  const [open, setOpen] = useState(false)

  const currentArea = searchParams.get('area')?.split(',').filter(Boolean) ?? []
  const currentCerts = searchParams.get('certifications')?.split(',').filter(Boolean) ?? []
  const activeCount = currentArea.length + currentCerts.length + (searchParams.get('specialisation') ? 1 : 0)

  function toggle(paramKey: string, value: string, current: string[]) {
    const params = new URLSearchParams(searchParams.toString())
    const updated = current.includes(value) ? current.filter(v => v !== value) : [...current, value]
    if (updated.length) params.set(paramKey, updated.join(','))
    else params.delete(paramKey)
    router.push('/results?' + params.toString())
  }

  function clearAll() {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('area')
    params.delete('certifications')
    params.delete('specialisation')
    router.push('/results?' + params.toString())
  }

  const filterContent = (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-tertiary)' }}>
          Certifications
        </p>
        {CERTIFICATIONS.map(cert => (
          <label key={cert} className="flex items-center gap-2.5 mb-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={currentCerts.includes(cert)}
              onChange={() => toggle('certifications', cert, currentCerts)}
              className="w-4 h-4 rounded"
              style={{ accentColor: '#B5631A' }}
            />
            <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>{cert}</span>
          </label>
        ))}
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-tertiary)' }}>
          Location
        </p>
        {LOCATIONS.map(loc => (
          <label key={loc.value} className="flex items-center gap-2.5 mb-2 cursor-pointer">
            <input
              type="checkbox"
              checked={currentArea.includes(loc.value)}
              onChange={() => toggle('area', loc.value, currentArea)}
              className="w-4 h-4 rounded"
              style={{ accentColor: '#B5631A' }}
            />
            <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>{loc.label}</span>
          </label>
        ))}
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-tertiary)' }}>
          Specialisation
        </p>
        {SPECIALISATIONS.map(spec => (
          <label key={spec.value} className="flex items-center gap-2.5 mb-2 cursor-pointer">
            <input
              type="checkbox"
              checked={searchParams.get('specialisation') === spec.value}
              onChange={() => {
                const params = new URLSearchParams(searchParams.toString())
                if (params.get('specialisation') === spec.value) params.delete('specialisation')
                else params.set('specialisation', spec.value)
                router.push('/results?' + params.toString())
              }}
              className="w-4 h-4 rounded"
              style={{ accentColor: '#B5631A' }}
            />
            <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>{spec.label}</span>
          </label>
        ))}
      </div>

      {activeCount > 0 && (
        <button
          onClick={clearAll}
          className="text-[12px] text-left underline"
          style={{ color: '#B5631A', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <div className="md:hidden px-3 py-2" style={{ borderBottom: '1px solid var(--border-tertiary)', background: 'var(--bg-primary)' }}>
        <button
          onClick={() => setOpen(o => !o)}
          className="flex items-center gap-2 text-[13px] font-medium px-3 py-1.5 rounded-lg"
          style={{
            background: activeCount > 0 ? '#FEF3E6' : 'var(--bg-secondary)',
            color: activeCount > 0 ? '#B5631A' : 'var(--text-secondary)',
            border: activeCount > 0 ? '1px solid #F0C080' : '1px solid var(--border-secondary)',
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/>
          </svg>
          Filters {activeCount > 0 && `(${activeCount})`}
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
          >
            <polyline points="6,9 12,15 18,9"/>
          </svg>
        </button>

        {open && (
          <div className="pt-4 pb-2 px-1">
            {filterContent}
          </div>
        )}
      </div>

      {/* Desktop sidebar */}
      <div
        className="hidden md:block p-4 sticky top-14"
        style={{
          background: 'var(--bg-primary)',
          borderRight: '1px solid var(--border-tertiary)',
          minHeight: 'calc(100vh - 56px)',
        }}
      >
        <p className="text-[12px] font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-tertiary)' }}>
          Refine
        </p>
        {filterContent}
      </div>
    </>
  )
}
