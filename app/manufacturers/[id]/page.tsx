import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getManufacturerById } from '@/lib/manufacturers'
import ProfileClient from '@/components/profile/ProfileClient'
import CatalogueSection from '@/components/profile/CatalogueSection'
import FactoryTour from '@/components/profile/FactoryTour'
import type { ManufacturerCapability } from '@/lib/types'

interface PageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ManufacturerProfilePage({ params, searchParams }: PageProps) {
  const { id } = await params
  const sp = await searchParams
  const openEnquiry = sp.enquire === '1'

  const mfr = await getManufacturerById(id)
  if (!mfr) notFound()

  const yearsInBusiness = mfr.established_year ? new Date().getFullYear() - mfr.established_year : null
  const minMoq = mfr.capabilities?.map(c => c.moq).filter(Boolean).reduce((a, b) => Math.min(a!, b!), Infinity)
  const leadTime = mfr.capabilities?.[0]
    ? mfr.capabilities[0].lead_time_min_weeks && mfr.capabilities[0].lead_time_max_weeks
      ? `${mfr.capabilities[0].lead_time_min_weeks}–${mfr.capabilities[0].lead_time_max_weeks} wks`
      : `${mfr.capabilities[0].lead_time_max_weeks} wks`
    : '—'

  return (
    <div className="min-h-screen">
      {/* Back bar */}
      <div style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-tertiary)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3">
          <Link
            href="/results"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium"
            style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Back to results
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4 pb-24">
        {/* Header */}
        <div
          className="rounded-2xl p-5 sm:p-6"
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-tertiary)' }}
        >
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h1 className="text-[20px] sm:text-[22px] font-semibold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.4px' }}>
                {mfr.name}
              </h1>
              <div className="flex items-center gap-1.5 mt-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-tertiary)' }}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  {mfr.location}{mfr.established_year ? ` · Est. ${mfr.established_year}` : ''}
                </span>
              </div>
            </div>
            {mfr.verified && (
              <span className="flex-shrink-0 text-[11px] font-medium rounded-full px-3 py-1" style={{ background: '#EAF3DE', color: '#3B6D11' }}>
                ✓ Verified
              </span>
            )}
          </div>

          {mfr.description && (
            <p className="text-[14px] leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              {mfr.description}
            </p>
          )}

          {mfr.certifications.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-4">
              {mfr.certifications.map(cert => (
                <span
                  key={cert}
                  className="text-[11px] font-medium rounded-full px-2.5 py-1"
                  style={{ background: '#EAF3DE', color: '#3B6D11', border: '1px solid #C8E6A8' }}
                >
                  {cert}
                </span>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-2">
            {[
              { num: minMoq !== Infinity ? `${minMoq}` : '—', label: 'Min. order (pcs)' },
              { num: leadTime, label: 'Lead time' },
              { num: yearsInBusiness ? `${yearsInBusiness} yrs` : '—', label: 'In business' },
            ].map(stat => (
              <div
                key={stat.label}
                className="rounded-xl p-3 text-center"
                style={{ background: 'var(--bg-secondary)' }}
              >
                <div className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
                  {stat.num}
                </div>
                <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Factory tour */}
        {mfr.video_url && <FactoryTour videoUrl={mfr.video_url} />}

        {/* Capabilities */}
        {mfr.capabilities && mfr.capabilities.length > 0 && (
          <div
            className="rounded-2xl p-5"
            style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-tertiary)' }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
              Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {mfr.capabilities.map((cap: ManufacturerCapability) => (
                <div
                  key={cap.id}
                  className="rounded-xl p-3"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-tertiary)' }}
                >
                  <div className="text-[13px] font-semibold capitalize mb-1" style={{ color: 'var(--text-primary)' }}>
                    {cap.garment_type}s
                  </div>
                  <div className="text-[12px] capitalize" style={{ color: 'var(--text-secondary)' }}>
                    {[
                      cap.gsm_min && cap.gsm_max ? `GSM ${cap.gsm_min}–${cap.gsm_max}` : null,
                      cap.fabric_types.join(', '),
                    ].filter(Boolean).join(' · ')}
                  </div>
                  {cap.finishes.length > 0 && (
                    <div className="text-[11px] mt-1 capitalize" style={{ color: 'var(--text-tertiary)' }}>
                      {cap.finishes.join(', ')}
                    </div>
                  )}
                  {cap.moq && (
                    <div className="mt-2">
                      <span
                        className="text-[10px] font-medium rounded-full px-2 py-0.5"
                        style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid var(--border-secondary)' }}
                      >
                        MOQ {cap.moq} pcs
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Catalogue */}
        {mfr.capabilities && mfr.capabilities.length > 0 && (
          <CatalogueSection capabilities={mfr.capabilities} />
        )}

        {/* Pricing */}
        {mfr.capabilities && mfr.capabilities.some(c => c.price_min) && (
          <div
            className="rounded-2xl p-5"
            style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-tertiary)' }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
              Pricing guide
            </h2>
            <div>
              {mfr.capabilities.filter(c => c.price_min).map((cap, i, arr) => (
                <div
                  key={cap.id}
                  className="flex justify-between items-center py-3"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--border-tertiary)' : 'none' }}
                >
                  <div>
                    <span className="text-[14px] capitalize" style={{ color: 'var(--text-primary)' }}>{cap.garment_type}</span>
                    <span className="text-[12px] ml-2" style={{ color: 'var(--text-tertiary)' }}>MOQ {cap.moq} pcs</span>
                  </div>
                  <span className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    ₹{cap.price_min}–{cap.price_max}
                    <span className="text-[12px] font-normal ml-1" style={{ color: 'var(--text-tertiary)' }}>/pc</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 p-4 flex gap-2"
        style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--border-tertiary)',
        }}
      >
        <div className="max-w-2xl mx-auto w-full">
          <ProfileClient
            manufacturerId={mfr.id}
            manufacturerName={mfr.name}
            openEnquiry={!!openEnquiry}
          />
        </div>
      </div>
    </div>
  )
}
