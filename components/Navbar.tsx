import Link from 'next/link'

export default function Navbar() {
  return (
    <nav
      style={{ background: 'var(--bg-primary)', borderBottom: '0.5px solid var(--border-tertiary)' }}
      className="h-[52px] px-6 flex items-center justify-between sticky top-0 z-50"
    >
      <Link href="/" className="text-[17px] font-medium tracking-[-0.3px]" style={{ color: 'var(--text-primary)' }}>
        portatlier<span style={{ color: '#B5631A' }}>.</span>
      </Link>
      <div className="flex items-center gap-5">
        <Link href="/" className="text-[13px] cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
          Discover
        </Link>
        <span className="text-[13px] cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
          For manufacturers
        </span>
        <button className="text-[13px] text-white px-[14px] py-[6px] rounded-md cursor-pointer" style={{ background: '#B5631A', border: 'none' }}>
          Sign up
        </button>
      </div>
    </nav>
  )
}
