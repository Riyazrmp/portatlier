import { Suspense } from 'react'
import { searchManufacturers } from '@/lib/manufacturers'
import ManufacturerCard from '@/components/results/ManufacturerCard'
import Sidebar from '@/components/results/Sidebar'
import ParsedPills from '@/components/results/ParsedPills'
import type { ManufacturerSearchParams } from '@/lib/types'
import Link from 'next/link'

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ResultsPage({ searchParams }: PageProps) {
  const sp = await searchParams

  function str(v: string | string[] | undefined): string | undefined {
    return Array.isArray(v) ? v[0] : v
  }

  const params: ManufacturerSearchParams & { q?: string } = {
    q: str(sp.q),
    garmentType: str(sp.garmentType),
    fabric: str(sp.fabric),
    finish: str(sp.finish),
    moq: sp.moq ? parseInt(str(sp.moq)!) : undefined,
    leadTimeWeeks: sp.leadTimeWeeks ? parseInt(str(sp.leadTimeWeeks)!) : undefined,
    priceRange: str(sp.priceRange) as ManufacturerSearchParams['priceRange'],
    certifications: str(sp.certifications)?.split(',').filter(Boolean),
    area: str(sp.area)?.split(',').filter(Boolean),
  }

  const manufacturers = await searchManufacturers(params)

  const hasPills = !!(sp.garmentType || sp.fabric || sp.finish || sp.moq || sp.leadTimeWeeks || sp.priceRange || sp.certifications)

  return (
    <div style={{ minHeight: 'calc(100vh - 52px)' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-primary)', borderBottom: '0.5px solid var(--border-tertiary)', padding: '16px 24px' }}>
        {sp.q && !hasPills && (
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
            Results for <strong style={{ color: 'var(--text-primary)' }}>&quot;{str(sp.q)}&quot;</strong>
          </div>
        )}
        <Suspense fallback={null}>
          {hasPills && <ParsedPills />}
        </Suspense>
        <div className="flex items-center justify-between">
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{manufacturers.length} manufacturer{manufacturers.length !== 1 ? 's' : ''}</strong> match your criteria
          </span>
          <div className="flex items-center gap-3">
            <Link href="/" style={{ fontSize: '12px', color: '#B5631A', textDecoration: 'none' }}>
              ← New search
            </Link>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr' }}>
        <Suspense fallback={<div style={{ width: '200px', borderRight: '0.5px solid var(--border-tertiary)', background: 'var(--bg-primary)' }} />}>
          <Sidebar />
        </Suspense>

        <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: 'calc(100vh - 160px)' }}>
          {manufacturers.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: '16px', marginBottom: '8px', color: 'var(--text-primary)' }}>No manufacturers found</div>
              <div style={{ fontSize: '13px' }}>Try adjusting your filters or{' '}
                <Link href="/" style={{ color: '#B5631A' }}>search again</Link>
              </div>
            </div>
          ) : (
            manufacturers.map(mfr => (
              <ManufacturerCard key={mfr.id} mfr={mfr} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
