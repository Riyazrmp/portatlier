'use client'

import { useState } from 'react'

interface Props {
  manufacturerId: string
  manufacturerName: string
  onClose: () => void
}

export default function EnquiryModal({ manufacturerId, manufacturerName, onClose }: Props) {
  const [form, setForm] = useState({
    buyerName: '',
    buyerEmail: '',
    buyerPhone: '',
    garmentType: '',
    quantity: '',
    timelineWeeks: '',
    budgetRange: '',
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  function set(key: string, value: string) {
    setForm(f => ({ ...f, [key]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.buyerName || !form.buyerEmail) return
    setStatus('sending')
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerName: form.buyerName,
          buyerEmail: form.buyerEmail,
          buyerPhone: form.buyerPhone || undefined,
          manufacturerId,
          garmentType: form.garmentType || undefined,
          quantity: form.quantity ? parseInt(form.quantity) : undefined,
          timelineWeeks: form.timelineWeeks ? parseInt(form.timelineWeeks) : undefined,
          budgetRange: form.budgetRange || undefined,
          notes: form.notes || undefined,
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-secondary)',
    borderRadius: '10px',
    padding: '10px 12px',
    fontSize: '14px',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.15s',
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-full sm:max-w-[480px] overflow-y-auto"
        style={{
          background: 'var(--bg-primary)',
          borderRadius: '24px 24px 0 0',
          maxHeight: '92dvh',
          padding: '24px',
        }}
        // On desktop, make it a centred card
        // eslint-disable-next-line react/forbid-dom-props
        {...({
          className: 'w-full sm:max-w-[480px] overflow-y-auto sm:rounded-3xl rounded-t-3xl',
          style: {
            background: 'var(--bg-primary)',
            maxHeight: '92dvh',
            padding: '24px',
          },
        } as object)}
      >
        {/* Handle bar (mobile) */}
        <div className="sm:hidden flex justify-center mb-4">
          <div className="w-10 h-1 rounded-full" style={{ background: 'var(--border-secondary)' }} />
        </div>

        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-[17px] font-semibold" style={{ color: 'var(--text-primary)' }}>Send enquiry</h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>to {manufacturerName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[18px] leading-none"
            style={{ background: 'var(--bg-secondary)', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            ×
          </button>
        </div>

        {status === 'sent' ? (
          <div className="py-8 text-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
              style={{ background: '#EAF3DE' }}
            >
              ✓
            </div>
            <p className="text-[16px] font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>Enquiry sent!</p>
            <p className="text-[14px] mb-6" style={{ color: 'var(--text-secondary)' }}>
              {manufacturerName} will reach out to you soon.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full font-medium text-[14px]"
              style={{ background: '#B5631A', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Your name *
                </label>
                <input
                  style={inputStyle}
                  value={form.buyerName}
                  onChange={e => set('buyerName', e.target.value)}
                  placeholder="Priya Sharma"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Email *
                </label>
                <input
                  style={inputStyle}
                  type="email"
                  value={form.buyerEmail}
                  onChange={e => set('buyerEmail', e.target.value)}
                  placeholder="you@brand.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Phone <span style={{ color: 'var(--text-tertiary)' }}>(optional)</span>
              </label>
              <input
                style={inputStyle}
                value={form.buyerPhone}
                onChange={e => set('buyerPhone', e.target.value)}
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Garment type
                </label>
                <input
                  style={inputStyle}
                  value={form.garmentType}
                  onChange={e => set('garmentType', e.target.value)}
                  placeholder="e.g. Hoodie"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Quantity (pcs)
                </label>
                <input
                  style={inputStyle}
                  type="number"
                  value={form.quantity}
                  onChange={e => set('quantity', e.target.value)}
                  placeholder="300"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Timeline (weeks)
                </label>
                <input
                  style={inputStyle}
                  type="number"
                  value={form.timelineWeeks}
                  onChange={e => set('timelineWeeks', e.target.value)}
                  placeholder="5"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Budget
                </label>
                <select
                  style={inputStyle}
                  value={form.budgetRange}
                  onChange={e => set('budgetRange', e.target.value)}
                >
                  <option value="">Not specified</option>
                  <option value="low">Low / budget</option>
                  <option value="mid">Mid-range</option>
                  <option value="high">Premium</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Additional notes
              </label>
              <textarea
                style={{ ...inputStyle, resize: 'vertical' }}
                rows={3}
                value={form.notes}
                onChange={e => set('notes', e.target.value)}
                placeholder="Fabric details, wash requirements, embellishments, branding needs..."
              />
            </div>

            {status === 'error' && (
              <div className="text-[13px] px-3 py-2.5 rounded-xl" style={{ background: '#FEF2F2', color: '#c0392b', border: '1px solid #FECACA' }}>
                Something went wrong — please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full font-medium text-[15px] py-3.5 rounded-2xl text-white mt-1 transition-opacity hover:opacity-90"
              style={{
                background: status === 'sending' ? '#c8843a' : '#B5631A',
                border: 'none',
                cursor: status === 'sending' ? 'wait' : 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {status === 'sending' ? 'Sending...' : 'Send enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
