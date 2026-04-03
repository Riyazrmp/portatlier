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
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSearch()
    }
  }

  return (
    <div
      style={{
        background: 'var(--bg-primary)',
        border: '0.5px solid var(--border-secondary)',
        borderRadius: '12px',
        padding: '14px 16px',
        marginBottom: '12px',
      }}
    >
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={3}
        placeholder="e.g. I want to make 300 pieces of oversized cotton hoodies, washed finish, need delivery in 5 weeks, mid-range budget..."
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          outline: 'none',
          fontFamily: 'inherit',
          fontSize: '14px',
          color: 'var(--text-primary)',
          resize: 'none',
          lineHeight: '1.5',
        }}
      />
      <div className="flex items-center justify-between mt-[10px]">
        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
          Press ⌘+Enter or click Search
        </span>
        <button
          onClick={handleSearch}
          style={{
            background: '#B5631A',
            color: '#fff',
            border: 'none',
            padding: '8px 18px',
            borderRadius: '8px',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          Search →
        </button>
      </div>
    </div>
  )
}
