import { getStats } from '@/lib/manufacturers'

export default async function StatsRow() {
  const stats = await getStats()

  const cards = [
    { num: stats.manufacturers.toString(), label: 'Verified\nmanufacturers', icon: '🏭' },
    { num: stats.suppliers.toString(), label: 'Fabric\nsuppliers', icon: '🧵' },
    { num: `${stats.brands.toLocaleString()}+`, label: 'Brands\nsourced', icon: '✨' },
  ]

  return (
    <div className="grid grid-cols-3 gap-3 mt-4">
      {cards.map(c => (
        <div
          key={c.label}
          className="rounded-xl p-4 text-center"
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-tertiary)' }}
        >
          <div className="text-xl mb-1">{c.icon}</div>
          <div className="text-[20px] sm:text-[22px] font-semibold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
            {c.num}
          </div>
          <div className="text-[11px] mt-0.5 whitespace-pre-line leading-tight" style={{ color: 'var(--text-tertiary)' }}>
            {c.label}
          </div>
        </div>
      ))}
    </div>
  )
}
