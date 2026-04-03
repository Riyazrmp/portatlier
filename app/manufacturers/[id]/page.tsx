import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getManufacturerById } from '@/lib/manufacturers'
import ProfileClient from '@/components/profile/ProfileClient'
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
    <div style={{ minHeight: 'calc(100vh - 52px)' }}>
      {/* Back bar */}
      <Link
        href="/results"
        style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)', padding: '16px 24px', background: 'var(--bg-primary)', borderBottom: '0.5px solid var(--border-tertiary)', textDecoration: 'none' }}
      >
        ← Back to results
      </Link>

      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '680px', margin: '0 auto' }}>
        {/* Header card */}
        <div style={{ background: 'var(--bg-primary)', border: '0.5px solid var(--border-tertiary)', borderRadius: '12px', padding: '18px' }}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <div style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>{mfr.name}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {mfr.location}{mfr.established_year ? ` — Est. ${mfr.established_year}` : ''}
              </div>
            </div>
            {mfr.verified && (
              <span style={{ fontSize: '11px', background: '#EAF3DE', color: '#3B6D11', borderRadius: '20px', padding: '4px 10px', whiteSpace: 'nowrap' }}>
                Verified
              </span>
            )}
          </div>

          {mfr.description && (
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '14px' }}>
              {mfr.description}
            </div>
          )}

          {mfr.certifications.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-4">
              {mfr.certifications.map(cert => (
                <span key={cert} style={{ fontSize: '11px', background: '#EAF3DE', color: '#3B6D11', border: '0.5px solid #B8D98A', borderRadius: '20px', padding: '2px 8px' }}>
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
              <div key={stat.label} style={{ background: 'var(--bg-secondary)', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)' }}>{stat.num}</div>
                <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        {mfr.capabilities && mfr.capabilities.length > 0 && (
          <div style={{ background: 'var(--bg-primary)', border: '0.5px solid var(--border-tertiary)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-tertiary)', marginBottom: '12px' }}>
              Capabilities
            </div>
            <div className="grid grid-cols-2 gap-2">
              {mfr.capabilities.map((cap: ManufacturerCapability) => (
                <div key={cap.id} style={{ background: 'var(--bg-secondary)', borderRadius: '8px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)', textTransform: 'capitalize' }}>
                    {cap.garment_type}s
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {[
                      cap.gsm_min && cap.gsm_max ? `GSM ${cap.gsm_min}–${cap.gsm_max}` : null,
                      cap.fabric_types.join(', '),
                    ].filter(Boolean).join(', ')}
                  </div>
                  {cap.finishes.length > 0 && (
                    <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '2px', textTransform: 'capitalize' }}>
                      {cap.finishes.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pricing */}
        {mfr.capabilities && mfr.capabilities.some(c => c.price_min) && (
          <div style={{ background: 'var(--bg-primary)', border: '0.5px solid var(--border-tertiary)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-tertiary)', marginBottom: '12px' }}>
              Pricing guide
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {mfr.capabilities.filter(c => c.price_min).map((cap, i, arr) => (
                <div
                  key={cap.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    padding: '6px 0',
                    borderBottom: i < arr.length - 1 ? '0.5px solid var(--border-tertiary)' : 'none',
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                    {cap.garment_type} (MOQ {cap.moq} pcs)
                  </span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    ₹{cap.price_min}–{cap.price_max} / pc
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <ProfileClient
          manufacturerId={mfr.id}
          manufacturerName={mfr.name}
          openEnquiry={!!openEnquiry}
        />
      </div>
    </div>
  )
}
