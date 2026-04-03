import { Suspense } from 'react'
import SearchBox from '@/components/home/SearchBox'
import FilterChips from '@/components/home/FilterChips'
import StatsRow from '@/components/home/StatsRow'

export default function HomePage() {
  return (
    <div style={{ minHeight: 'calc(100vh - 52px)' }}>
      <div style={{ padding: '40px 24px 28px' }}>
        <div style={{ fontSize: '11px', color: '#B5631A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
          Delhi / NCR sourcing network
        </div>
        <h1 style={{ fontSize: '26px', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.25, marginBottom: '6px' }}>
          Find the right manufacturer<br />for your clothing brand
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Describe what you want to make — we&apos;ll find the right fit
        </p>
        <SearchBox />
      </div>

      <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-tertiary)', margin: '14px 0', position: 'relative' }}>
        <span style={{ background: 'var(--bg-tertiary)', padding: '0 12px', position: 'relative', zIndex: 1 }}>
          or filter manually
        </span>
        <div style={{ position: 'absolute', top: '50%', left: '24px', right: '24px', height: '0.5px', background: 'var(--border-tertiary)', zIndex: 0 }} />
      </div>

      <FilterChips />

      <Suspense fallback={
        <div className="grid grid-cols-3 gap-[10px] px-6 pb-7">
          {[1, 2, 3].map(i => (
            <div key={i} style={{ background: 'var(--bg-secondary)', borderRadius: '8px', padding: '14px', height: '64px' }} />
          ))}
        </div>
      }>
        <StatsRow />
      </Suspense>
    </div>
  )
}
