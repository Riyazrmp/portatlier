'use client'

import { useState } from 'react'
import EnquiryModal from './EnquiryModal'

export default function ProfileClient({
  manufacturerId,
  manufacturerName,
  openEnquiry,
}: {
  manufacturerId: string
  manufacturerName: string
  openEnquiry?: boolean
}) {
  const [showModal, setShowModal] = useState(openEnquiry ?? false)

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="w-full font-medium text-[15px] py-3.5 rounded-2xl text-white transition-opacity hover:opacity-90 active:scale-[0.99]"
        style={{ background: '#B5631A', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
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
