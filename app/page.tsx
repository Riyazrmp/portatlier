import { Suspense } from 'react'
import SearchBox from '@/components/home/SearchBox'
import FilterChips from '@/components/home/FilterChips'
import StatsRow from '@/components/home/StatsRow'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="px-4 sm:px-6 pt-12 pb-8 max-w-3xl mx-auto">
        <div
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-6 text-[11px] font-medium tracking-wide uppercase"
          style={{ background: '#FEF3E6', color: '#B5631A', border: '1px solid #F0C080' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#B5631A] inline-block" />
          Delhi / NCR sourcing network
        </div>

        <h1
          className="text-[28px] sm:text-[34px] font-semibold leading-tight mb-3"
          style={{ color: 'var(--text-primary)', letterSpacing: '-0.5px' }}
        >
          Find the right manufacturer<br className="hidden sm:block" /> for your clothing brand
        </h1>
        <p className="text-[15px] mb-8" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          Describe what you want to make — we&apos;ll match you with verified manufacturers in Delhi/NCR.
        </p>

        <SearchBox />
      </div>

      {/* Divider */}
      <div className="px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px" style={{ background: 'var(--border-tertiary)' }} />
          <span className="text-[12px]" style={{ color: 'var(--text-tertiary)' }}>or browse by category</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border-tertiary)' }} />
        </div>
      </div>

      {/* Filter chips */}
      <div className="max-w-3xl mx-auto">
        <FilterChips />
      </div>

      {/* Stats */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <Suspense fallback={
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[72px] rounded-xl animate-pulse" style={{ background: 'var(--bg-secondary)' }} />
            ))}
          </div>
        }>
          <StatsRow />
        </Suspense>
      </div>
    </div>
  )
}
