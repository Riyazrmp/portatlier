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
    <div className="min-h-screen">
      {/* Top bar */}
      <div
        className="px-4 sm:px-6 py-3 flex items-center justify-between"
        style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-tertiary)' }}
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[13px] font-medium"
          style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
          Search
        </Link>
        <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>{manufacturers.length}</strong> manufacturers
        </span>
      </div>

      {/* Parsed pills / query label */}
      {(sp.q || hasPills) && (
        <div className="px-4 sm:px-6 pt-3 pb-2" style={{ background: 'var(--bg-primary)' }}>
          {sp.q && !hasPills && (
            <p className="text-[13px] mb-2" style={{ color: 'var(--text-secondary)' }}>
              Showing results for <strong style={{ color: 'var(--text-primary)' }}>&ldquo;{str(sp.q)}&rdquo;</strong>
            </p>
          )}
          <Suspense fallback={null}>
            {hasPills && <ParsedPills />}
          </Suspense>
        </div>
      )}

      {/* Main layout: sidebar + cards */}
      <div className="flex flex-col md:flex-row">
        {/* Sidebar — full width on mobile (collapsible), fixed column on desktop */}
        <div className="md:w-[220px] md:flex-shrink-0">
          <Suspense fallback={null}>
            <Sidebar />
          </Suspense>
        </div>

        {/* Cards */}
        <div className="flex-1 p-3 sm:p-4 flex flex-col gap-3">
          {manufacturers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-[40px] mb-4">🔍</div>
              <div className="text-[16px] font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                No manufacturers found
              </div>
              <div className="text-[14px] mb-5" style={{ color: 'var(--text-secondary)' }}>
                Try adjusting your filters or searching for something else
              </div>
              <Link
                href="/"
                className="text-[13px] font-medium px-4 py-2 rounded-full"
                style={{ background: '#B5631A', color: '#fff', textDecoration: 'none' }}
              >
                Start a new search
              </Link>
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
