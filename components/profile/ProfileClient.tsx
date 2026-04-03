'use client'

import { useState } from 'react'
import EnquiryModal from './EnquiryModal'

export default function ProfileClient({ manufacturerId, manufacturerName, openEnquiry }: { manufacturerId: string; manufacturerName: string; openEnquiry?: boolean }) {
  const [showModal, setShowModal] = useState(openEnquiry ?? false)

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        style={{ width: '100%', background: '#B5631A', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit' }}
      >
        Send enquiry to {manufacturerName}
      </button>
      {showModal && (
        <EnquiryModal
          manufacturerId={manufacturerId}
          manufacturerName={manufacturerName}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
