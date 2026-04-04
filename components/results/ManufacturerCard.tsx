'use client'

import Link from 'next/link'
import type { Manufacturer } from '@/lib/types'

function getLeadTime(mfr: Manufacturer): string {
  if (!mfr.capabilities?.length) return '—'
  const cap = mfr.capabilities[0]
  if (cap.lead_time_min_weeks && cap.lead_time_max_weeks) return `${cap.lead_time_min_weeks}–${cap.lead_time_max_weeks} wks`
  if (cap.lead_time_max_weeks) return `${cap.lead_time_max_weeks} wks`
  return '—'
}

function getMoq(mfr: Manufacturer): string {
  if (!mfr.capabilities?.length) return '—'
  const moqs = mfr.capabilities.map(c => c.moq).filter(Boolean) as number[]
  if (!moqs.length) return '—'
  return `${Math.min(...moqs)} pcs`
}

function getPrice(mfr: Manufacturer): string {
  if (!mfr.capabilities?.length) return '—'
  const cap = mfr.capabilities[0]
  if (cap.price_min && cap.price_max) return `₹${cap.price_min}–${cap.price_max}`
  return '—'
}

function getGarmentTags(mfr: Manufacturer): string[] {
  if (!mfr.capabilities?.length) return []
  const types = mfr.capabilities.map(c => c.garment_type)
  return [...new Set(types)].slice(0, 4)
}

export default function ManufacturerCard({ mfr }: { mfr: Manufacturer }) {
  const tags = getGarmentTags(mfr)
  const yearsInBusiness = mfr.established_year ? new Date().getFullYear() - mfr.established_year : null

  return (
    <div
      className="rounded-2xl p-4 sm:p-5 transition-all duration-150 hover:shadow-md cursor-pointer"
      style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-tertiary)',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-[15px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
              {mfr.name}
            </h3>
            {mfr.verified && (
              <span
                className="text-[10px] font-medium rounded-full px-2 py-0.5 flex-shrink-0"
                style={{ background: '#EAF3DE', color: '#3B6D11' }}
              >
                ✓ Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-tertiary)', flexShrink: 0 }}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="text-[12px]" style={{ color: 'var(--text-tertiary)' }}>
              {mfr.location}{yearsInBusiness ? ` · Est. ${mfr.established_year}` : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Garment type tags */}
      {tags.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mb-3">
          {tags.map(tag => (
            <span
              key={tag}
              className="text-[11px] rounded-full px-2.5 py-0.5 capitalize"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-tertiary)' }}
            >
              {tag}
            </span>
          ))}
          {mfr.certifications.length > 0 && mfr.certifications.map(cert => (
            <span
              key={cert}
              className="text-[10px] rounded-full px-2 py-0.5"
              style={{ background: '#EAF3DE', color: '#3B6D11', border: '1px solid #C8E6A8' }}
            >
              {cert}
            </span>
          ))}
        </div>
      )}

      {/* Stats row */}
      <div
        className="grid grid-cols-3 gap-2 mb-3 rounded-xl p-3"
        style={{ background: 'var(--bg-secondary)' }}
      >
        {[
          { label: 'Min. order', value: getMoq(mfr) },
          { label: 'Lead time', value: getLeadTime(mfr) },
          { label: 'Per piece', value: getPrice(mfr) },
        ].map(stat => (
          <div key={stat.label} className="text-center">
            <div className="text-[13px] sm:text-[14px] font-semibold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>
              {stat.value}
            </div>
            <div className="text-[10px] sm:text-[11px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Link
          href={`/manufacturers/${mfr.id}`}
          className="flex-1 text-center text-[13px] font-medium py-2 rounded-xl transition-colors"
          style={{
            border: '1px solid var(--border-secondary)',
            color: 'var(--text-secondary)',
            textDecoration: 'none',
            background: 'transparent',
          }}
        >
          View profile
        </Link>
        <Link
          href={`/manufacturers/${mfr.id}?enquire=1`}
          className="flex-1 text-center text-[13px] font-medium py-2 rounded-xl text-white transition-opacity hover:opacity-90"
          style={{ background: '#B5631A', textDecoration: 'none' }}
        >
          Send enquiry
        </Link>
      </div>
    </div>
  )
}
