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
      if (res.ok) setStatus('sent')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--bg-secondary)',
    border: '0.5px solid var(--border-secondary)',
    borderRadius: '8px',
    padding: '8px 12px',
    fontSize: '13px',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    outline: 'none',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '11px',
    color: 'var(--text-secondary)',
    display: 'block',
    marginBottom: '4px',
  }

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div style={{ background: 'var(--bg-primary)', borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)' }}>Send enquiry</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>to {manufacturerName}</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--text-tertiary)', padding: '0 0 0 8px' }}>×</button>
        </div>

        {status === 'sent' ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>✓</div>
            <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '6px' }}>Enquiry sent!</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {manufacturerName} will get back to you shortly.
            </div>
            <button onClick={onClose} style={{ background: '#B5631A', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label style={labelStyle}>Your name *</label>
                <input style={inputStyle} value={form.buyerName} onChange={e => set('buyerName', e.target.value)} placeholder="Priya Sharma" required />
              </div>
              <div>
                <label style={labelStyle}>Email *</label>
                <input style={inputStyle} type="email" value={form.buyerEmail} onChange={e => set('buyerEmail', e.target.value)} placeholder="you@brand.com" required />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Phone (optional)</label>
              <input style={inputStyle} value={form.buyerPhone} onChange={e => set('buyerPhone', e.target.value)} placeholder="+91 98765 43210" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label style={labelStyle}>Garment type</label>
                <input style={inputStyle} value={form.garmentType} onChange={e => set('garmentType', e.target.value)} placeholder="e.g. Hoodie" />
              </div>
              <div>
                <label style={labelStyle}>Quantity (pcs)</label>
                <input style={inputStyle} type="number" value={form.quantity} onChange={e => set('quantity', e.target.value)} placeholder="300" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label style={labelStyle}>Timeline (weeks)</label>
                <input style={inputStyle} type="number" value={form.timelineWeeks} onChange={e => set('timelineWeeks', e.target.value)} placeholder="5" />
              </div>
              <div>
                <label style={labelStyle}>Budget range</label>
                <select style={inputStyle} value={form.budgetRange} onChange={e => set('budgetRange', e.target.value)}>
                  <option value="">Not specified</option>
                  <option value="low">Low / budget</option>
                  <option value="mid">Mid-range</option>
                  <option value="high">Premium</option>
                </select>
              </div>
            </div>
            <div>
              <label style={labelStyle}>Additional notes</label>
              <textarea
                style={{ ...inputStyle, resize: 'vertical' }}
                rows={3}
                value={form.notes}
                onChange={e => set('notes', e.target.value)}
                placeholder="Fabric details, wash requirements, embellishments, etc."
              />
            </div>

            {status === 'error' && (
              <div style={{ fontSize: '12px', color: '#c0392b', padding: '8px 12px', background: '#fef2f2', borderRadius: '6px' }}>
                Something went wrong. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              style={{ width: '100%', background: status === 'sending' ? '#c8843a' : '#B5631A', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '14px', cursor: status === 'sending' ? 'wait' : 'pointer', fontFamily: 'inherit' }}
            >
              {status === 'sending' ? 'Sending...' : `Send enquiry to ${manufacturerName}`}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
