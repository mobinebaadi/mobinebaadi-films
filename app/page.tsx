'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { weddings } from '@/lib/weddings'

export default function HomePage() {
  const introRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [introVisible, setIntroVisible] = useState(true)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  // Fade out intro logo as user scrolls past
  useEffect(() => {
    const onScroll = () => {
      const intro = introRef.current
      if (!intro) return
      const rect = intro.getBoundingClientRect()
      const progress = Math.max(0, -rect.top / rect.height)
      intro.style.opacity = String(Math.max(0, 1 - progress * 2.5))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Intersection observer for grid items
  useEffect(() => {
    const items = document.querySelectorAll('.grid-item')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' })
    items.forEach(item => obs.observe(item))
    return () => obs.disconnect()
  }, [])

  const handleMouseEnter = (id: string) => {
    setHoveredId(id)
    setPlayingId(id)
    const vid = videoRefs.current[id]
    if (vid) {
      vid.currentTime = 0
      vid.play().catch(() => {})
    }
  }

  const handleMouseLeave = (id: string) => {
    setHoveredId(null)
    setPlayingId(null)
    const vid = videoRefs.current[id]
    if (vid) {
      vid.pause()
      vid.currentTime = 0
    }
  }

  return (
    <main>
      {/* ─── INTRO SCREEN: 16:9, white, centered logo ─── */}
      <div
        ref={introRef}
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          aspectRatio: '16 / 9',
          background: 'var(--white)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div style={{
          textAlign: 'center',
          animation: 'logoFadeIn 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(18px, 2.5vw, 32px)',
            fontWeight: 300,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: 'var(--black)',
          }}>
            Mobinebaadi
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(11px, 1.2vw, 14px)',
            fontWeight: 300,
            letterSpacing: '0.5em',
            textTransform: 'uppercase',
            color: 'var(--gray-400)',
            marginTop: '8px',
          }}>
            Films
          </p>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          animation: 'scrollHint 2s 2s ease-in-out infinite',
          opacity: 0,
        }}>
          <span style={{
            fontSize: '10px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--gray-400)',
          }}>Scroll</span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, var(--gray-400), transparent)',
          }} />
        </div>
      </div>

      {/* ─── WEDDING GRID 3×5 ─── */}
      <section
        ref={gridRef}
        style={{
          background: 'var(--white)',
          padding: '0',
          position: 'relative',
          zIndex: 20,
        }}
      >
        {/* Section label */}
        <div style={{
          padding: '80px 40px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ display: 'block', width: '32px', height: '1px', background: 'var(--gray-400)' }} />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--gray-400)',
            }}>Selected Weddings</span>
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: 'var(--gray-400)',
            fontStyle: 'italic',
          }}>
            {weddings.length} Films
          </span>
        </div>

        {/* 3-column grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.06)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          {weddings.map((wedding, index) => (
            <WeddingCell
              key={wedding.id}
              wedding={wedding}
              index={index}
              isHovered={hoveredId === wedding.id}
              onMouseEnter={() => handleMouseEnter(wedding.id)}
              onMouseLeave={() => handleMouseLeave(wedding.id)}
              videoRef={(el) => { videoRefs.current[wedding.id] = el }}
            />
          ))}
        </div>

        {/* Footer area */}
        <div style={{
          padding: '80px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
            }}>
              Ready to tell<br />
              <em>your story?</em>
            </p>
          </div>
          <Link href="/contact" style={{
            fontFamily: 'var(--font-display)',
            fontSize: '12px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--black)',
            border: '1px solid rgba(0,0,0,0.25)',
            padding: '14px 32px',
            transition: 'background 0.25s, color 0.25s',
            display: 'inline-block',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--white)'
            e.currentTarget.style.color = 'var(--black)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--black)'
          }}
          >
            Get in touch
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(0,0,0,0.08)',
        padding: '28px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--white)',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 300, letterSpacing: '0.06em' }}>
          Mobinebaadi Films
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Instagram', 'YouTube', 'Vimeo'].map(s => (
            <a key={s} href="#" style={{
              fontSize: '11px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--gray-400)',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--black)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-400)')}
            >{s}</a>
          ))}
        </div>
        <span style={{ fontSize: '11px', color: 'var(--gray-600)', letterSpacing: '0.06em' }}>
          © {new Date().getFullYear()} Mobin Ebadi
        </span>
      </footer>

      <style>{`
        @keyframes logoFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollHint {
          0%   { opacity: 0; transform: translateX(-50%) translateY(0); }
          30%  { opacity: 1; }
          100% { opacity: 0; transform: translateX(-50%) translateY(12px); }
        }
        .grid-item {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s var(--ease-out), transform 0.7s var(--ease-out);
        }
      `}</style>
    </main>
  )
}

// ─── Individual wedding cell ───────────────────────────────────────────────────
function WeddingCell({
  wedding,
  index,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  videoRef,
}: {
  wedding: (typeof weddings)[0]
  index: number
  isHovered: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  videoRef: (el: HTMLVideoElement | null) => void
}) {
  return (
    <Link
      href={`/wedding/${wedding.slug}`}
      className="grid-item"
      style={{
        display: 'block',
        position: 'relative',
        aspectRatio: '4 / 5',
        background: wedding.coverColor,
        overflow: 'hidden',
        transitionDelay: `${(index % 3) * 0.08}s`,
        textDecoration: 'none',
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Placeholder gradient bg (replace with real image) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at 60% 40%, ${wedding.coverColor} 0%, #000 100%)`,
        opacity: isHovered ? 0.5 : 1,
        transition: 'opacity 0.5s',
      }} />

      {/* Video (plays on hover — add real src) */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: isHovered ? 0.7 : 0,
          transition: 'opacity 0.6s',
        }}
        // src={wedding.videoUrl} — uncomment and add real video URL
      />

      {/* Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: isHovered
          ? 'linear-gradient(to top, rgba(0,0,0,0.75) 30%, transparent 70%)'
          : 'linear-gradient(to top, rgba(0,0,0,0.5) 20%, transparent 60%)',
        transition: 'background 0.4s',
      }} />

      {/* Index number */}
      <span style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        fontFamily: 'var(--font-display)',
        fontSize: '11px',
        letterSpacing: '0.14em',
        color: 'rgba(255,255,255,0.35)',
      }}>
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Play indicator on hover */}
      {isHovered && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '48px',
          height: '48px',
          border: '1px solid rgba(255,255,255,0.5)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'fadeInScale 0.3s var(--ease-out)',
        }}>
          <div style={{
            width: 0,
            height: 0,
            borderTop: '7px solid transparent',
            borderBottom: '7px solid transparent',
            borderLeft: '12px solid rgba(255,255,255,0.8)',
            marginLeft: '3px',
          }} />
        </div>
      )}

      {/* Name & location */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '20px',
        transform: isHovered ? 'translateY(0)' : 'translateY(4px)',
        transition: 'transform 0.35s var(--ease-out)',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(18px, 2vw, 26px)',
          fontWeight: 300,
          letterSpacing: '0.02em',
          color: 'var(--black)',
          lineHeight: 1.2,
          marginBottom: '4px',
        }}>
          {wedding.couple}
        </p>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '11px',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'translateY(0)' : 'translateY(4px)',
          transition: 'opacity 0.3s 0.05s, transform 0.3s 0.05s',
        }}>
          {wedding.location} — {wedding.date}
        </p>
      </div>

      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
          to   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </Link>
  )
}
