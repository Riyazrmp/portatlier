'use client'

import { useState, useRef } from 'react'
import type { ManufacturerCapability } from '@/lib/types'

const GARMENT_GRADIENTS: Record<string, [string, string][]> = {
  hoodie:     [['#2D3250', '#424769'], ['#1E2640', '#353C60'], ['#3A4070', '#515880'], ['#252B50', '#3D4575']],
  't-shirt':  [['#4A7C9E', '#6FA3C7'], ['#3A6A8A', '#5A90B5'], ['#5590B0', '#7ABDD8'], ['#406880', '#6090AC']],
  jeans:      [['#1B3A6B', '#2E5FA3'], ['#142D55', '#244E8A'], ['#223070', '#3560A8'], ['#1A3565', '#2A559A']],
  kurta:      [['#7B4E2D', '#B5804E'], ['#6A3E20', '#A06A3A'], ['#8A5835', '#C4905A'], ['#704028', '#A07045']],
  jacket:     [['#2D4A3E', '#4A7C68'], ['#1E3A2E', '#3A6855'], ['#384E44', '#558870'], ['#253E32', '#406A58']],
  sweatshirt: [['#4A3728', '#7A6050'], ['#3A2818', '#6A5040'], ['#554030', '#856860'], ['#402E20', '#705848']],
  jogger:     [['#3D3D3D', '#6B6B6B'], ['#2D2D2D', '#585858'], ['#484848', '#787878'], ['#383838', '#656565']],
  polo:       [['#2D5A4A', '#4A8A6F'], ['#1E4A3A', '#3A7A5F'], ['#386858', '#558880'], ['#254838', '#406858']],
  shirt:      [['#5B4A7A', '#8B7AAA'], ['#4A3868', '#7A6898'], ['#685880', '#9888B8'], ['#504068', '#8070A0']],
  default:    [['#4A4A5A', '#6A6A7A'], ['#3A3A4A', '#5A5A6A'], ['#555568', '#757582'], ['#404050', '#606070']],
}

const SLIDE_LABELS = ['Front', 'Back', 'Detail', 'Colorway']

function getGradients(type: string) {
  const key = type.toLowerCase()
  return GARMENT_GRADIENTS[key] ?? GARMENT_GRADIENTS.default
}

function gradientStyle(colors: [string, string], angle = 135) {
  return `linear-gradient(${angle}deg, ${colors[0]} 0%, ${colors[1]} 100%)`
}

function GarmentIcon({ type, size = 52 }: { type: string; size?: number }) {
  const icons: Record<string, React.ReactNode> = {
    hoodie: (
      <svg viewBox="0 0 80 80" fill="none" width={size} height={size}>
        <path d="M30 12 Q40 8 50 12 L62 24 L54 28 L54 64 L26 64 L26 28 L18 24 Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M30 12 Q40 20 50 12" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
      </svg>
    ),
    't-shirt': (
      <svg viewBox="0 0 80 80" fill="none" width={size} height={size}>
        <path d="M28 14 Q40 10 52 14 L64 26 L56 30 L56 62 L24 62 L24 30 L16 26 Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    jeans: (
      <svg viewBox="0 0 80 80" fill="none" width={size} height={size}>
        <path d="M24 16 L56 16 L60 40 L48 40 L40 56 L32 40 L20 40 Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M32 40 L28 68 M48 40 L52 68" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
      </svg>
    ),
    jacket: (
      <svg viewBox="0 0 80 80" fill="none" width={size} height={size}>
        <path d="M28 12 L20 24 L28 28 L28 64 L52 64 L52 28 L60 24 L52 12 L44 20 L36 20 Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M36 20 L44 20 L40 28" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
      </svg>
    ),
    kurta: (
      <svg viewBox="0 0 80 80" fill="none" width={size} height={size}>
        <path d="M28 10 Q40 8 52 10 L60 24 L52 28 L52 72 L28 72 L28 28 L20 24 Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M37 10 L37 26 M43 10 L43 26" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
      </svg>
    ),
    default: (
      <svg viewBox="0 0 80 80" fill="none" width={size} height={size}>
        <path d="M28 14 Q40 10 52 14 L64 26 L56 30 L56 62 L24 62 L24 30 L16 26 Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  }
  return <>{icons[type.toLowerCase()] ?? icons.default}</>
}

function ImageSlide({
  photo,
  gradient,
  label,
  garmentType,
  large,
}: {
  photo?: string
  gradient: [string, string]
  label: string
  garmentType: string
  large?: boolean
}) {
  const h = large ? 260 : 120

  if (photo) {
    return (
      <div className="relative flex-shrink-0" style={{ width: large ? '100%' : 160, height: h, borderRadius: large ? 0 : 12, overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={garmentType} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    )
  }

  return (
    <div
      className="relative flex-shrink-0 flex flex-col items-center justify-center gap-2"
      style={{
        width: large ? '100%' : 160,
        height: h,
        background: gradientStyle(gradient),
        borderRadius: large ? 0 : 12,
      }}
    >
      <GarmentIcon type={garmentType} size={large ? 64 : 40} />
      <span
        className="text-[10px] uppercase tracking-widest font-medium"
        style={{ color: 'rgba(255,255,255,0.5)' }}
      >
        {label}
      </span>
    </div>
  )
}

function CatalogueDrawer({ cap, onClose }: { cap: ManufacturerCapability; onClose: () => void }) {
  const gradients = getGradients(cap.garment_type)
  const [activeIdx, setActiveIdx] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Slides: real photos if available, else one placeholder per gradient variant
  const slides: Array<{ photo?: string; gradient: [string, string]; label: string }> =
    cap.photos && cap.photos.length > 0
      ? cap.photos.map((photo, i) => ({ photo, gradient: gradients[i % gradients.length], label: SLIDE_LABELS[i % SLIDE_LABELS.length] }))
      : gradients.map((g, i) => ({ gradient: g, label: SLIDE_LABELS[i] }))

  function handleScroll() {
    if (!scrollRef.current) return
    const idx = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth)
    setActiveIdx(idx)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{ background: 'var(--bg-primary)', maxHeight: '92dvh', display: 'flex', flexDirection: 'column' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Gallery */}
        <div className="relative" style={{ flexShrink: 0 }}>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto"
            style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {slides.map((s, i) => (
              <div key={i} style={{ scrollSnapAlign: 'start', flexShrink: 0, width: '100%' }}>
                <ImageSlide
                  photo={s.photo}
                  gradient={s.gradient}
                  label={s.label}
                  garmentType={cap.garment_type}
                  large
                />
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          {slides.length > 1 && (
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
              {slides.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: i === activeIdx ? 16 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === activeIdx ? '#fff' : 'rgba(255,255,255,0.4)',
                    transition: 'width 0.2s ease',
                  }}
                />
              ))}
            </div>
          )}

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full w-8 h-8 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.35)', color: '#fff', border: 'none', cursor: 'pointer' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          {/* Photo count badge */}
          <div
            className="absolute top-4 left-4 rounded-full px-2.5 py-1 text-[11px] font-medium"
            style={{ background: 'rgba(0,0,0,0.35)', color: '#fff' }}
          >
            {activeIdx + 1} / {slides.length}
          </div>
        </div>

        {/* Thumbnail strip */}
        {slides.length > 1 && (
          <div
            className="flex gap-2 px-4 pt-3 pb-1 overflow-x-auto"
            style={{ scrollbarWidth: 'none', flexShrink: 0 }}
          >
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  scrollRef.current?.scrollTo({ left: i * scrollRef.current.offsetWidth, behavior: 'smooth' })
                  setActiveIdx(i)
                }}
                style={{
                  flexShrink: 0,
                  width: 52,
                  height: 52,
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: i === activeIdx ? '2px solid #B5631A' : '2px solid transparent',
                  padding: 0,
                  cursor: 'pointer',
                  background: gradientStyle(s.gradient),
                }}
              >
                {!s.photo && (
                  <div className="w-full h-full flex items-center justify-center">
                    <GarmentIcon type={cap.garment_type} size={28} />
                  </div>
                )}
                {s.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Details */}
        <div className="p-5 flex flex-col gap-4 overflow-y-auto">
          <div>
            <h2
              className="text-[22px] font-semibold capitalize"
              style={{ color: 'var(--text-primary)', letterSpacing: '-0.4px' }}
            >
              {cap.garment_type}s
            </h2>
            {cap.gsm_min && cap.gsm_max && (
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                GSM {cap.gsm_min}–{cap.gsm_max}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'MOQ', value: cap.moq ? `${cap.moq} pcs` : '—' },
              {
                label: 'Lead time',
                value: cap.lead_time_min_weeks && cap.lead_time_max_weeks
                  ? `${cap.lead_time_min_weeks}–${cap.lead_time_max_weeks} wks`
                  : cap.lead_time_max_weeks ? `${cap.lead_time_max_weeks} wks` : '—',
              },
              {
                label: 'Price/pc',
                value: cap.price_min && cap.price_max ? `₹${cap.price_min}–${cap.price_max}` : '—',
              },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: 'var(--bg-secondary)' }}>
                <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>
                  {s.value}
                </div>
                <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {cap.fabric_types.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>Fabrics</p>
              <div className="flex flex-wrap gap-1.5">
                {cap.fabric_types.map(f => (
                  <span key={f} className="text-[12px] capitalize rounded-full px-3 py-1" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-tertiary)' }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {cap.finishes.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>Finishes</p>
              <div className="flex flex-wrap gap-1.5">
                {cap.finishes.map(f => (
                  <span key={f} className="text-[12px] capitalize rounded-full px-3 py-1" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-tertiary)' }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {cap.embellishments.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-tertiary)' }}>Embellishments</p>
              <div className="flex flex-wrap gap-1.5">
                {cap.embellishments.map(e => (
                  <span key={e} className="text-[12px] capitalize rounded-full px-3 py-1" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-tertiary)' }}>
                    {e}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="h-2" />
        </div>
      </div>
    </div>
  )
}

export default function CatalogueSection({ capabilities }: { capabilities: ManufacturerCapability[] }) {
  const [selected, setSelected] = useState<ManufacturerCapability | null>(null)

  if (!capabilities.length) return null

  return (
    <>
      <div
        className="rounded-2xl p-5"
        style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-tertiary)' }}
      >
        <h2 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-tertiary)' }}>
          Catalogue
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {capabilities.map(cap => {
            const gradients = getGradients(cap.garment_type)
            const photoCount = cap.photos?.length ?? gradients.length
            const firstPhoto = cap.photos?.[0]

            return (
              <button
                key={cap.id}
                onClick={() => setSelected(cap)}
                className="rounded-2xl overflow-hidden text-left transition-transform active:scale-[0.97] hover:opacity-90"
                style={{ border: 'none', padding: 0, cursor: 'pointer', background: 'transparent' }}
              >
                {/* Thumbnail */}
                <div
                  className="relative flex items-center justify-center"
                  style={{ height: 120, background: gradientStyle(gradients[0]), borderRadius: '16px 16px 0 0' }}
                >
                  {firstPhoto
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={firstPhoto} alt={cap.garment_type} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <GarmentIcon type={cap.garment_type} size={44} />
                  }
                  {/* Photo count badge */}
                  <div
                    className="absolute bottom-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-medium flex items-center gap-1"
                    style={{ background: 'rgba(0,0,0,0.4)', color: '#fff' }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                    </svg>
                    {photoCount}
                  </div>
                </div>
                {/* Footer */}
                <div
                  className="px-3 py-2.5"
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-tertiary)',
                    borderTop: 'none',
                    borderRadius: '0 0 16px 16px',
                  }}
                >
                  <div className="text-[13px] font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>
                    {cap.garment_type}s
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                    {cap.moq ? `MOQ ${cap.moq} pcs` : 'Explore'}
                    {' · '}
                    <span className="capitalize">{cap.fabric_types[0]}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {selected && (
        <CatalogueDrawer cap={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
