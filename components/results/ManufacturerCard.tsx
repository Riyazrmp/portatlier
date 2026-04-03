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
  const tags: string[] = []
  for (const cap of mfr.capabilities) {
    tags.push(cap.garment_type)
    cap.fabric_types.slice(0, 1).forEach(f => tags.push(f))
    cap.finishes.slice(0, 1).forEach(f => tags.push(f))
  }
  return [...new Set(tags)].slice(0, 5)
}

export default function ManufacturerCard({ mfr }: { mfr: Manufacturer }) {
  const tags = getGarmentTags(mfr)

  return (
    <div
      style={{
        background: 'var(--bg-primary)',
        border: '0.5px solid var(--border-tertiary)',
        borderRadius: '12px',
        padding: '14px',
        cursor: 'pointer',
        transition: 'border-color 0.15s',
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-primary)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-tertiary)')}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{mfr.name}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '1px' }}>{mfr.location}</div>
        </div>
        {mfr.verified && (
          <span style={{ fontSize: '10px', background: '#EAF3DE', color: '#3B6D11', borderRadius: '20px', padding: '3px 8px', whiteSpace: 'nowrap' }}>
            Verified
          </span>
        )}
      </div>

      {tags.length > 0 && (
        <div className="flex gap-[5px] flex-wrap mb-[10px]">
          {tags.map(tag => (
            <span
              key={tag}
              style={{ fontSize: '11px', background: 'var(--bg-secondary)', color: 'var(--text-secondary)', borderRadius: '20px', padding: '2px 8px', textTransform: 'capitalize' }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        <div>
          <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{getMoq(mfr)}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Min. order</div>
        </div>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{getLeadTime(mfr)}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Lead time</div>
        </div>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{getPrice(mfr)}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Per piece</div>
        </div>
      </div>

      <div className="flex gap-[6px] mt-[10px] pt-[10px]" style={{ borderTop: '0.5px solid var(--border-tertiary)' }}>
        <Link
          href={`/manufacturers/${mfr.id}`}
          style={{ fontSize: '11px', border: '0.5px solid var(--border-secondary)', background: 'transparent', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', color: 'var(--text-secondary)', textDecoration: 'none' }}
        >
          View profile
        </Link>
        <EnquiryButton manufacturerId={mfr.id} manufacturerName={mfr.name} />
      </div>
    </div>
  )
}

function EnquiryButton({ manufacturerId, manufacturerName }: { manufacturerId: string; manufacturerName: string }) {
  return (
    <Link
      href={`/manufacturers/${manufacturerId}?enquire=1`}
      style={{ fontSize: '11px', background: '#B5631A', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', textDecoration: 'none' }}
    >
      Send enquiry
    </Link>
  )
}
