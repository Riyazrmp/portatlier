'use client'

import { useState } from 'react'

function getEmbedUrl(url: string): { type: 'youtube' | 'vimeo' | 'mp4'; src: string } | null {
  try {
    const u = new URL(url)

    // YouTube
    if (u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be')) {
      const id = u.hostname.includes('youtu.be')
        ? u.pathname.slice(1)
        : u.searchParams.get('v') ?? u.pathname.split('/').pop()
      if (!id) return null
      return { type: 'youtube', src: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` }
    }

    // Vimeo
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop()
      if (!id) return null
      return { type: 'vimeo', src: `https://player.vimeo.com/video/${id}?autoplay=1` }
    }

    // Direct video file
    if (url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.mov')) {
      return { type: 'mp4', src: url }
    }

    return null
  } catch {
    return null
  }
}

export default function FactoryTour({ videoUrl }: { videoUrl: string }) {
  const [playing, setPlaying] = useState(false)
  const embed = getEmbedUrl(videoUrl)

  if (!embed) return null

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ border: '1px solid var(--border-tertiary)' }}
    >
      {/* Section label */}
      <div
        className="px-5 pt-4 pb-3"
        style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-tertiary)' }}
      >
        <h2 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
          Factory tour
        </h2>
      </div>

      {/* Video area */}
      <div className="relative" style={{ aspectRatio: '16/9', background: '#111' }}>
        {playing ? (
          embed.type === 'mp4' ? (
            <video
              src={embed.src}
              autoPlay
              controls
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          ) : (
            <iframe
              src={embed.src}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
            />
          )
        ) : (
          /* Placeholder / play button */
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 group"
            style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)', border: 'none', cursor: 'pointer' }}
          >
            {/* Decorative factory silhouette */}
            <svg viewBox="0 0 240 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="180" style={{ opacity: 0.2, position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}>
              <rect x="10" y="40" width="220" height="40" fill="white"/>
              <rect x="20" y="20" width="40" height="60" fill="white"/>
              <rect x="80" y="30" width="50" height="50" fill="white"/>
              <rect x="150" y="25" width="60" height="55" fill="white"/>
              <rect x="30" y="10" width="8" height="30" fill="white"/>
              <rect x="95" y="5" width="8" height="25" fill="white"/>
              <rect x="170" y="8" width="8" height="17" fill="white"/>
            </svg>

            {/* Play button */}
            <div
              className="relative z-10 flex items-center justify-center rounded-full transition-transform group-hover:scale-110"
              style={{ width: 56, height: 56, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1.5px solid rgba(255,255,255,0.3)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 3 }}>
                <path d="M5 3l14 9-14 9V3z"/>
              </svg>
            </div>

            <span className="relative z-10 text-[13px] font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Watch factory tour
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
