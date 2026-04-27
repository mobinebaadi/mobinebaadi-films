'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import { weddings } from '@/lib/weddings'

const INTRO_PHOTOS = [
  '/images/01.jpg',
  '/images/02.jpg',
  '/images/03.jpg',
  '/images/04.jpg',
  '/images/05.jpg',
  '/images/06.jpg',
]

// Cards same size as grid: 33.33vw wide, 50vh tall
// Middle column (02, 05) staggered: 02 higher, 05 lower
const OFF_SCREEN: [number, number][] = [
  [-32,   4],
  [ 34, -50],
  [108,   4],
  [-32,  52],
  [ 34, 120],
  [108,  52],
]
const SCATTERED: [number, number][] = [
  [3,    7],
  [36,  -5],
  [69,   5],
  [3,   57],
  [36,  67],
  [69,  55],
]
const GRID: [number, number][] = [
  [0,      0],
  [33.333, 0],
  [66.666, 0],
  [0,      41.666],
  [33.333, 41.666],
  [66.666, 41.666],
]

const BRANDS = ['GOLF TOURNAMENT', 'DYSON', 'LCWIKIKI', 'BEAUTY BRANDS', 'JASWELY', 'F1 MOTORS']

type Phase = 'white' | 'counting' | 'scattered' | 'snapping' | 'done'

export default function HomePage() {
  const [phase, setPhase] = useState<Phase>('white')
  const [counter, setCounter] = useState(0)
  const [logoVisible, setLogoVisible] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const autoScrollRef = useRef<number | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isAutoScrolling = useRef(false)

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRef.current) { cancelAnimationFrame(autoScrollRef.current); autoScrollRef.current = null }
    isAutoScrolling.current = false
  }, [])

  const startAutoScroll = useCallback(() => {
    if (isAutoScrolling.current) return
    isAutoScrolling.current = true
    const tick = () => {
      if (!isAutoScrolling.current) return
      window.scrollBy(0, 0.6)
      autoScrollRef.current = requestAnimationFrame(tick)
    }
    autoScrollRef.current = requestAnimationFrame(tick)
  }, [])

  const resetIdleTimer = useCallback(() => {
    stopAutoScroll()
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    idleTimerRef.current = setTimeout(startAutoScroll, 8000)
  }, [stopAutoScroll, startAutoScroll])

  useEffect(() => {
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const t = (fn: () => void, ms: number) => {
      const id = setTimeout(() => { if (!cancelled) fn() }, ms)
      timers.push(id)
    }

    t(() => setLogoVisible(true), 100)

    let interval: ReturnType<typeof setInterval> | null = null
    const startCount = setTimeout(() => {
      if (cancelled) return
      setPhase('counting')
      let pct = 0
      interval = setInterval(() => {
        if (cancelled) { clearInterval(interval!); return }
        pct += 2
        setCounter(Math.min(pct, 100))
        if (pct >= 100) {
          clearInterval(interval!)
          if (!cancelled) {
            t(() => setPhase('scattered'), 60)
            t(() => setPhase('snapping'), 1400)
            t(() => {
              setPhase('done')
              window.dispatchEvent(new Event('intro-done'))
              resetIdleTimer()
            }, 2600)
          }
        }
      }, 30)
    }, 800)

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      clearTimeout(startCount)
      if (interval) clearInterval(interval)
    }
  }, [resetIdleTimer])

  useEffect(() => {
    const onActivity = () => resetIdleTimer()
    const events = ['mousemove', 'wheel', 'touchstart', 'keydown', 'click']
    events.forEach(e => window.addEventListener(e, onActivity, { passive: true }))
    return () => {
      events.forEach(e => window.removeEventListener(e, onActivity))
      stopAutoScroll()
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [resetIdleTimer, stopAutoScroll])

  const handleMouseEnter = (id: string) => {
    setHoveredId(id)
    const vid = videoRefs.current[id]
    if (vid) { vid.currentTime = 0; vid.play().catch(() => {}) }
  }
  const handleMouseLeave = (id: string) => {
    setHoveredId(null)
    const vid = videoRefs.current[id]
    if (vid) { vid.pause(); vid.currentTime = 0 }
  }

  const showIntro = phase !== 'done'

  const getCardStyle = (i: number): React.CSSProperties => {
    const [ol, ot] = OFF_SCREEN[i]
    const [sl, st] = SCATTERED[i]
    const [gl, gt] = GRID[i]
    const col = i % 3

    // Scattered: 28vw x 35vw (true 4:5)
    // Grid: 33.333vw x 41.666vw (true 4:5)
    if (phase === 'white' || phase === 'counting') {
      return {
        position: 'absolute',
        left: `${ol}%`, top: `${ot}%`,
        width: '28vw', height: '35vw',
        overflow: 'hidden', opacity: 0, transition: 'none',
      }
    }

    if (phase === 'scattered') {
      return {
        position: 'absolute',
        left: `${sl}%`, top: `${st}%`,
        width: '28vw', height: '35vw',
        overflow: 'hidden', opacity: 1,
        transition: `left 0.75s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.08}s,
                     top 0.75s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.08}s,
                     opacity 0.5s ease ${i * 0.07}s`,
      }
    }

    // Snap to grid — full 33.333vw x 41.666vw (4:5)
    return {
      position: 'absolute',
      left: `${gl}%`, top: `${gt}%`,
      width: '33.333vw', height: '41.666vw',
      overflow: 'hidden', opacity: 1,
      transition: `left 0.85s cubic-bezier(0.77,0,0.175,1) ${col * 0.07}s,
                   top 0.85s cubic-bezier(0.77,0,0.175,1) ${col * 0.07}s,
                   width 0.85s cubic-bezier(0.77,0,0.175,1) ${col * 0.07}s,
                   height 0.85s cubic-bezier(0.77,0,0.175,1) ${col * 0.07}s`,
    }
  }

  const marqueeText = BRANDS.join('   ·   ') + '   ·   '

  return (
    <main style={{ background: '#fff', minHeight: '100vh', fontFamily: "'Jost', sans-serif" }}>

      {/* ── INTRO ── */}
      {showIntro && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: '#fff', overflow: 'hidden' }}>
          {INTRO_PHOTOS.map((src, i) => (
            <div key={i} style={getCardStyle(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
            </div>
          ))}

          {/* Big logo — Marcellus, blend difference always */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center', zIndex: 30,
            opacity: logoVisible && phase !== 'snapping' ? 1 : 0,
            transition: 'opacity 0.5s ease',
            pointerEvents: 'none',
            mixBlendMode: 'difference',
            width: '100%',
          }}>
            <p style={{
              fontFamily: "'Marcellus', serif",
              fontSize: 'clamp(48px, 9vw, 128px)',
              letterSpacing: '.04em',
              textTransform: 'uppercase',
              color: '#fff', lineHeight: 1, whiteSpace: 'nowrap',
            }}>Mobinebaadi</p>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 'clamp(11px, 1.4vw, 18px)',
              fontWeight: 300, letterSpacing: '.55em',
              textTransform: 'uppercase', color: '#fff',
              opacity: 0.7, marginTop: '14px',
            }}>Films</p>
          </div>

          {/* Counter — bigger */}
          <div style={{
            position: 'absolute', bottom: '28px', left: '44px', zIndex: 30,
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(20px, 2.5vw, 28px)',
            fontWeight: 700,
            letterSpacing: '.12em', textTransform: 'uppercase', color: '#111',
            opacity: phase === 'counting' || phase === 'scattered' ? 1 : 0,
            transition: 'opacity 0.3s',
          }}>{counter}%</div>
        </div>
      )}

      {/* ── WEDDING GRID ── */}
      <section>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {weddings.map((w, i) => (
            <WeddingCell
              key={w.id} wedding={w} index={i}
              coverPhoto={i < 6 ? INTRO_PHOTOS[i] : undefined}
              isHovered={hoveredId === w.id}
              onMouseEnter={() => handleMouseEnter(w.id)}
              onMouseLeave={() => handleMouseLeave(w.id)}
              videoRef={(el) => { videoRefs.current[w.id] = el }}
            />
          ))}
        </div>
      </section>

      {/* ── COMMERCIAL SECTION ── */}
      <section style={{ background: '#fff', borderTop: '1px solid #e8e8e8' }}>

        {/* Moving brand text marquee */}
        <div style={{ overflow: 'hidden', borderBottom: '1px solid #e8e8e8', padding: '28px 0', background: '#fff' }}>
          <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'marqueeRTL 16s linear infinite' }}>
            {[...Array(4)].map((_, r) => (
              <span key={r} style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(40px, 7vw, 96px)',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#111',
                letterSpacing: '-.01em',
                lineHeight: 1,
                padding: '0 40px',
                flexShrink: 0,
              }}>{marqueeText}</span>
            ))}
          </div>
        </div>

        {/* Content grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 2fr',
          gap: '80px', padding: '80px 44px',
          alignItems: 'start',
        }}>
          {/* Left — brand list */}
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '.2em', textTransform: 'uppercase', color: '#999', fontWeight: 400, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ display: 'inline-block', width: '24px', height: '1px', background: '#bbb' }} />
              Brands
            </p>
            {['dyson', 'LCWIKIKI', 'beauty', 'brands', 'CAMPAIGNS', 'EVENTS', 'PRODUCTS', 'tournaments'].map((b, i) => (
              <p key={i} style={{
                fontFamily: i % 2 === 0 ? "'Jost', sans-serif" : "'Jost', sans-serif",
                fontSize: i < 2 ? '28px' : '22px',
                fontWeight: i < 4 ? 700 : 400,
                color: '#111',
                lineHeight: 1.3,
                letterSpacing: i < 2 ? '.02em' : '.01em',
                textTransform: i % 2 === 0 ? 'none' : 'uppercase',
              }}>{b}</p>
            ))}

            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '14px', fontWeight: 300,
              color: '#666', lineHeight: 1.8,
              marginTop: '32px', maxWidth: '320px',
            }}>
              Trusted by global brands to create with his own style of creation to scale visuals.
            </p>
          </div>

          {/* Right — 3 photos */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', alignItems: 'start' }}>
            {['/images/04.jpg', '/images/02.jpg', '/images/08.jpg'].map((src, i) => (
              <div key={i} style={{
                aspectRatio: i === 1 ? '3/4' : '4/5',
                overflow: 'hidden',
                marginTop: i === 1 ? '-40px' : '0',
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLANK SECTION — future updates ── */}
      <section style={{
        minHeight: '100vh',
        background: '#fff',
        borderTop: '1px solid #e8e8e8',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <p style={{
          fontFamily: "'Marcellus', serif",
          fontSize: 'clamp(24px, 3vw, 40px)',
          color: '#e0e0e0',
          letterSpacing: '.06em',
          textTransform: 'uppercase',
        }}>More coming soon</p>
      </section>

      {/* ── CTA ── */}
      <div style={{
        padding: '80px 44px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderTop: '1px solid #e8e8e8',
      }}>
        <p style={{
          fontFamily: "'Marcellus', serif",
          fontSize: 'clamp(28px, 4vw, 52px)',
          lineHeight: 1.15, color: '#111',
        }}>Ready to tell your story?</p>
        <Link href="/contact" style={{
          fontFamily: "'Jost', sans-serif", fontSize: '12px',
          letterSpacing: '.2em', textTransform: 'uppercase',
          color: '#111', border: '1px solid #111', padding: '14px 32px',
          display: 'inline-block', transition: 'background .25s, color .25s', fontWeight: 400,
        }}
        onMouseEnter={e => { e.currentTarget.style.background='#111'; e.currentTarget.style.color='#fff' }}
        onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#111' }}
        >Get in touch</Link>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #e8e8e8', padding: '28px 44px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontFamily: "'Marcellus', serif", fontSize: '18px', color: '#111', letterSpacing: '.04em' }}>
          Mobinebaadi Films
        </span>
        <div style={{ display: 'flex', gap: '24px' }}>
          {['Instagram','YouTube','Vimeo'].map(s => (
            <a key={s} href="#" style={{
              fontFamily: "'Jost', sans-serif", fontSize: '11px',
              letterSpacing: '.14em', textTransform: 'uppercase',
              color: '#999', fontWeight: 300, transition: 'color .2s',
            }}
            onMouseEnter={e=>(e.currentTarget.style.color='#111')}
            onMouseLeave={e=>(e.currentTarget.style.color='#999')}
            >{s}</a>
          ))}
        </div>
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', color: '#bbb', fontWeight: 300 }}>
          © {new Date().getFullYear()} Mobin Ebadi
        </span>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Marcellus&family=Jost:wght@300;400;500;700&family=Oswald:wght@400;700&display=swap');
        @keyframes marqueeRTL { from{transform:translateX(0)} to{transform:translateX(-25%)} }
      `}</style>
    </main>
  )
}

function WeddingCell({ wedding, index, coverPhoto, isHovered, onMouseEnter, onMouseLeave, videoRef }: {
  wedding: (typeof weddings)[0]; index: number; coverPhoto?: string
  isHovered: boolean; onMouseEnter: () => void; onMouseLeave: () => void
  videoRef: (el: HTMLVideoElement | null) => void
}) {
  return (
    <Link href={`/wedding/${wedding.slug}`} style={{
      display: 'block', position: 'relative', aspectRatio: '4 / 5',
      background: wedding.coverColor, overflow: 'hidden', textDecoration: 'none',
      borderRight: index % 3 !== 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}
    onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    >
      {coverPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={coverPhoto} alt={wedding.couple} style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center top',
          opacity: isHovered ? 0.6 : 1, transition: 'opacity .5s',
        }} />
      ) : (
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse at 60% 40%, ${wedding.coverColor} 0%, #000 100%)`,
          opacity: isHovered ? 0.4 : 0.85, transition: 'opacity .5s',
        }} />
      )}

      <video ref={videoRef} muted loop playsInline preload="none" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', opacity: isHovered ? 1 : 0, transition: 'opacity .6s',
      }} />

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 25%, transparent 60%)',
      }} />

      <span style={{
        position: 'absolute', top: '20px', left: '20px',
        fontFamily: "'Jost', sans-serif", fontSize: '11px',
        letterSpacing: '.12em', color: 'rgba(255,255,255,0.4)', fontWeight: 300,
      }}>{String(index + 1).padStart(2, '0')}</span>

      {isHovered && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '52px', height: '52px',
          border: '1px solid rgba(255,255,255,0.6)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '13px solid rgba(255,255,255,0.85)', marginLeft: '4px' }} />
        </div>
      )}

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px',
        transform: isHovered ? 'translateY(0)' : 'translateY(6px)', transition: 'transform .35s',
      }}>
        {/* Couple name — Jost bold all caps */}
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: 'clamp(14px, 1.6vw, 20px)',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '.06em',
          color: '#fff', lineHeight: 1.2, marginBottom: '5px',
        }}>{wedding.couple}</p>
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: '11px',
          letterSpacing: '.14em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)', fontWeight: 300,
          opacity: isHovered ? 1 : 0, transition: 'opacity .3s .05s',
        }}>{wedding.location} — {wedding.date}</p>
      </div>
    </Link>
  )
}
