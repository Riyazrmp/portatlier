import { getStats } from '@/lib/manufacturers'

export default async function StatsRow() {
  const stats = await getStats()

  const cards = [
    { num: stats.manufacturers.toString(), label: 'Verified manufacturers' },
    { num: stats.suppliers.toString(), label: 'Fabric suppliers' },
    { num: `${stats.brands.toLocaleString()}+`, label: 'Brands sourced' },
  ]

  return (
    <div className="grid grid-cols-3 gap-[10px] px-6 pb-7">
      {cards.map((c) => (
        <div
          key={c.label}
          style={{ background: 'var(--bg-secondary)', borderRadius: '8px', padding: '14px' }}
        >
          <div style={{ fontSize: '22px', fontWeight: 500, color: 'var(--text-primary)' }}>{c.num}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>{c.label}</div>
        </div>
      ))}
    </div>
  )
}
