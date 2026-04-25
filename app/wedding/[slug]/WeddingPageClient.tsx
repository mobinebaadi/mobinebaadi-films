'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { Wedding } from '@/lib/weddings'

export default function WeddingPageClient({
  wedding,
  next,
  prev,
}: {
  wedding: Wedding
  next: Wedding
  prev: Wedding
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [videoVisible, setVideoVisible] = useState(false)

  useEffect(() => {
    // Reveal animation
    const timer = setTimeout(() => setVideoVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const togglePlay = () => {
    const vid = videoRef.current
    if (!vid) return
    if (playing) {
      vid.pause()
      setPlaying(false)
    } else {
      vid.play().catch(() => {})
      setPlaying(true)
    }
  }

  return (
    <main style={{
      background: 'var(--white)',
      minHeight: '100vh',
      paddingTop: '100px',
    }}>
      {/* ─── Hero title ─── */}
      <div style={{
        padding: '0 40px 60px',
        opacity: videoVisible ? 1 : 0,
        transform: videoVisible ? 'none' : 'translateY(20px)',
        transition: 'opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out)',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '11px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--gray-400)',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <Link href="/" style={{
            color: 'var(--gray-400)',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--black)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-400)')}
          >
            ← All Weddings
          </Link>
        </p>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(48px, 8vw, 96px)',
          fontWeight: 300,
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          marginBottom: '24px',
        }}>
          {wedding.couple.split(' & ').map((name, i) => (
            <span key={i}>
              {i === 1 && <span style={{ fontStyle: 'italic' }}> & </span>}
              {i === 1 ? <em>{name}</em> : name}
            </span>
          ))}
        </h1>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          {[
            { label: 'Location', val: wedding.location },
            { label: 'Date', val: wedding.date },
            { label: 'Season', val: wedding.season },
          ].map(item => (
            <div key={item.label}>
              <p style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gray-600)', marginBottom: '3px' }}>
                {item.label}
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 400 }}>
                {item.val}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Video player ─── */}
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        background: wedding.coverColor,
        overflow: 'hidden',
        opacity: videoVisible ? 1 : 0,
        transition: 'opacity 1s 0.2s var(--ease-out)',
        cursor: 'none',
      }}
      onClick={togglePlay}
      >
        {/* Background cover */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, ${wedding.coverColor} 0%, #000 100%)`,
        }} />

        {/* Video element */}
        <video
          ref={videoRef}
          muted={false}
          loop
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: playing ? 1 : 0,
            transition: 'opacity 0.5s',
          }}
          onEnded={() => setPlaying(false)}
          // src={wedding.videoUrl} — uncomment when you add real video URLs
        />

        {/* Play/pause UI */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: playing ? 'transparent' : 'rgba(0,0,0,0.3)',
          transition: 'background 0.4s',
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            border: '1px solid rgba(255,255,255,0.5)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: playing ? 0 : 1,
            transform: playing ? 'scale(0.8)' : 'scale(1)',
            transition: 'opacity 0.3s, transform 0.3s',
          }}>
            <div style={{
              width: 0,
              height: 0,
              borderTop: '11px solid transparent',
              borderBottom: '11px solid transparent',
              borderLeft: '18px solid rgba(255,255,255,0.85)',
              marginLeft: '4px',
            }} />
          </div>
        </div>

        {/* Placeholder text when no video */}
        {!wedding.videoUrl && (
          <div style={{
            position: 'absolute',
            bottom: '32px',
            left: '40px',
            right: '40px',
          }}>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.35)',
              fontStyle: 'italic',
              letterSpacing: '0.06em',
            }}>
              Add your Vimeo or YouTube embed URL in lib/weddings.ts
            </p>
          </div>
        )}
      </div>

      {/* ─── Story / description ─── */}
      <div style={{
        padding: '80px 40px',
        maxWidth: '720px',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(20px, 2.5vw, 28px)',
          fontWeight: 300,
          lineHeight: 1.7,
          letterSpacing: '0.01em',
          color: 'rgba(255,255,255,0.8)',
          fontStyle: 'italic',
        }}>
          {wedding.description}
        </p>

        <div style={{ marginTop: '40px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {wedding.tags.map(tag => (
            <span key={tag} style={{
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--gray-400)',
              border: '1px solid rgba(255,255,255,0.12)',
              padding: '6px 14px',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ─── Next / Prev ─── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
      }}>
        {[
          { label: '← Previous', wedding: prev },
          { label: 'Next →', wedding: next },
        ].map(({ label, wedding: w }, i) => (
          <Link key={i} href={`/wedding/${w.slug}`} style={{
            display: 'block',
            padding: '48px 40px',
            borderRight: i === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
            textAlign: i === 1 ? 'right' : 'left',
            transition: 'background 0.25s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <p style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-600)', marginBottom: '8px' }}>
              {label}
            </p>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(22px, 3vw, 36px)',
              fontWeight: 300,
              letterSpacing: '-0.01em',
            }}>
              {w.couple}
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '12px', color: 'var(--gray-400)', marginTop: '4px', fontStyle: 'italic' }}>
              {w.location}
            </p>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '28px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 300, letterSpacing: '0.06em' }}>
          Mobinebaadi Films
        </Link>
        <span style={{ fontSize: '11px', color: 'var(--gray-600)' }}>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  )
}
