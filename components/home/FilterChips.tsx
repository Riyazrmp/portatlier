'use client'

import { useRouter } from 'next/navigation'

export default function FilterChips() {
  const router = useRouter()

  function navigate(key: string, value: string) {
    if (!value) return
    router.push(`/results?${key}=${encodeURIComponent(value)}`)
  }

  const chipStyle = {
    background: 'var(--bg-primary)',
    border: '0.5px solid var(--border-secondary)',
    borderRadius: '20px',
    padding: '6px 12px',
    fontSize: '12px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  }

  const selectStyle = {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontSize: '12px',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    cursor: 'pointer',
  }

  return (
    <div className="flex gap-2 flex-wrap px-6 pb-6">
      <div style={chipStyle}>
        Garment:{' '}
        <select style={selectStyle} onChange={(e) => navigate('garmentType', e.target.value)}>
          <option value="">Any</option>
          <option value="t-shirt">T-shirt</option>
          <option value="hoodie">Hoodie</option>
          <option value="jeans">Jeans</option>
          <option value="kurta">Kurta</option>
          <option value="jacket">Jacket</option>
          <option value="sweatshirt">Sweatshirt</option>
          <option value="jogger">Jogger</option>
        </select>
      </div>
      <div style={chipStyle}>
        Fabric:{' '}
        <select style={selectStyle} onChange={(e) => navigate('fabric', e.target.value)}>
          <option value="">Any</option>
          <option value="cotton">Cotton</option>
          <option value="denim">Denim</option>
          <option value="polyester">Polyester</option>
          <option value="linen">Linen</option>
          <option value="fleece">Fleece</option>
          <option value="french terry">French Terry</option>
        </select>
      </div>
      <div style={chipStyle}>
        MOQ:{' '}
        <select style={selectStyle} onChange={(e) => navigate('moq', e.target.value)}>
          <option value="">Any</option>
          <option value="50">≤ 50 pcs</option>
          <option value="100">≤ 100 pcs</option>
          <option value="200">≤ 200 pcs</option>
          <option value="500">≤ 500 pcs</option>
        </select>
      </div>
      <div style={chipStyle}>
        Lead time:{' '}
        <select style={selectStyle} onChange={(e) => navigate('leadTimeWeeks', e.target.value)}>
          <option value="">Any</option>
          <option value="2">≤ 2 weeks</option>
          <option value="4">≤ 4 weeks</option>
          <option value="6">≤ 6 weeks</option>
        </select>
      </div>
    </div>
  )
}
