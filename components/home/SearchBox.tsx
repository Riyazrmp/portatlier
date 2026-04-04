'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBox() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  function handleSearch() {
    const q = query.trim()
    if (q) router.push('/results?q=' + encodeURIComponent(q))
    else router.push('/results')
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSearch()
  }

  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-secondary)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
      }}
    >
      <textarea
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={3}
        placeholder="e.g. 300 oversized cotton hoodies, washed finish, 5 week delivery, mid-range budget..."
        className="w-full px-4 pt-4 pb-2 resize-none outline-none bg-transparent text-[14px] leading-relaxed placeholder:text-[var(--text-tertiary)]"
        style={{ color: 'var(--text-primary)', fontFamily: 'inherit' }}
      />
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderTop: '1px solid var(--border-tertiary)' }}
      >
        <span className="text-[12px]" style={{ color: 'var(--text-tertiary)' }}>
          ⌘ + Enter to search
        </span>
        <button
          onClick={handleSearch}
          className="text-[13px] font-medium text-white px-5 py-2 rounded-xl transition-opacity hover:opacity-90 active:scale-[0.98]"
          style={{ background: '#B5631A' }}
        >
          Search →
        </button>
      </div>
    </div>
  )
}
