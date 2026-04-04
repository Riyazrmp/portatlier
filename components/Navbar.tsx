import Link from 'next/link'

export default function Navbar() {
  return (
    <nav
      style={{
        background: 'rgba(255,255,255,0.92)',
        borderBottom: '1px solid var(--border-tertiary)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      className="h-14 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-50"
    >
      <Link
        href="/"
        className="text-[18px] font-semibold tracking-[-0.5px]"
        style={{ color: 'var(--text-primary)' }}
      >
        portatlier<span style={{ color: '#B5631A' }}>.</span>
      </Link>

      <div className="flex items-center gap-3 sm:gap-5">
        <Link
          href="/"
          className="hidden sm:block text-[13px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          Discover
        </Link>
        <span
          className="hidden sm:block text-[13px] cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          For manufacturers
        </span>
        <Link
          href="#"
          className="text-[13px] font-medium text-white px-4 py-[7px] rounded-full"
          style={{ background: '#B5631A' }}
        >
          Sign up
        </Link>
      </div>
    </nav>
  )
}
