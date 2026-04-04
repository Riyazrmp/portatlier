'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const FILTERS = [
  {
    key: 'garmentType',
    label: 'Garment',
    options: ['t-shirt', 'hoodie', 'jeans', 'kurta', 'jacket', 'sweatshirt', 'jogger'],
  },
  {
    key: 'fabric',
    label: 'Fabric',
    options: ['cotton', 'denim', 'polyester', 'linen', 'fleece', 'french terry'],
  },
  {
    key: 'moq',
    label: 'MOQ',
    options: [
      { label: '≤ 50 pcs', value: '50' },
      { label: '≤ 100 pcs', value: '100' },
      { label: '≤ 200 pcs', value: '200' },
      { label: '≤ 500 pcs', value: '500' },
    ],
  },
  {
    key: 'leadTimeWeeks',
    label: 'Lead time',
    options: [
      { label: '≤ 2 weeks', value: '2' },
      { label: '≤ 4 weeks', value: '4' },
      { label: '≤ 6 weeks', value: '6' },
    ],
  },
]

export default function FilterChips() {
  const router = useRouter()
  const [selected, setSelected] = useState<Record<string, string>>({})

  const hasSelection = Object.values(selected).some(v => v !== '')

  function handleChange(key: string, value: string) {
    setSelected(prev => ({ ...prev, [key]: value }))
  }

  function handleSearch() {
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(selected)) {
      if (value) params.set(key, value)
    }
    router.push(`/results?${params.toString()}`)
  }

  return (
    <div className="px-4 sm:px-6 py-4 pb-6">
      <div className="flex gap-2 flex-nowrap overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {FILTERS.map(filter => (
          <div
            key={filter.key}
            className="flex-shrink-0 flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px]"
            style={{
              background: selected[filter.key] ? 'var(--bg-accent, #FEF3E6)' : 'var(--bg-primary)',
              border: selected[filter.key] ? '1px solid #F0C080' : '1px solid var(--border-secondary)',
              color: 'var(--text-secondary)',
            }}
          >
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{filter.label}</span>
            <select
              className="bg-transparent border-none outline-none text-[13px] cursor-pointer"
              style={{ color: 'var(--text-secondary)', fontFamily: 'inherit', maxWidth: '90px' }}
              value={selected[filter.key] ?? ''}
              onChange={e => handleChange(filter.key, e.target.value)}
            >
              <option value="">Any</option>
              {filter.options.map(opt =>
                typeof opt === 'string'
                  ? <option key={opt} value={opt}>{opt}</option>
                  : <option key={opt.value} value={opt.value}>{opt.label}</option>
              )}
            </select>
          </div>
        ))}
      </div>

      {hasSelection && (
        <div className="mt-4">
          <button
            onClick={handleSearch}
            className="rounded-full px-5 py-2 text-[13px] font-medium transition-opacity hover:opacity-90"
            style={{ background: '#B5631A', color: '#fff' }}
          >
            Find manufacturers
          </button>
        </div>
      )}
    </div>
  )
}
