'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { weddings } from '@/lib/weddings'

const CELL_COLORS = [
  '#1a1a1a','#2d2d2d','#3a3a3a','#c9c4bc','#b5b0a8',
  '#d4d0c9','#bfbab3','#c5c0b8','#b8b3ab','#cdc8c0',
  '#c2bdb5','#bbb6ae','#c8c3bb','#444','#888'
]

export default function HomePage() {
  const [counter, setCounter] = useState(0)
  const [logoVisible, setLogoVisible] = useState(false)
  const [counterVisible, setCounterVisible] = useState(false)
  const [visibleCells, setVisibleCells] = useState<number[]>([])
  const [logoGone, setLogoGone] = useState(false)
  const [taglineVisible, setTaglineVisible] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // 1. Logo fades in
    const t1 = setTimeout(() => setLogoVisible(true), 300)

    // 2. Counter starts after 2s
    const t2 = setTimeout(() => {
      setCounterVisible(true)
      let pct = 0
      intervalRef.current = setInterval(() => {
        pct += 2
        setCounter(pct)
        if (pct >= 100) {
          clearInterval(intervalRef.current!)
          // 3. First 6 cells rise up behind logo
          const firsts = [0,1,2,3,4,5]
          firsts.forEach((idx, i) => {
            setTimeout(() => setVisibleCells(prev => [...prev, idx]), i * 120)
          })
          // 4. Logo fades out
          setTimeout(() => {
            setLogoGone(true)
            setCounterVisible(false)
          }, 800)
          // 5. Rest of cells fill in
          const rest = [6,7,8,9,10,11,12,13,14]
          rest.forEach((idx, i) => {
            setTimeout(() => setVisibleCells(prev => [...prev, idx]), 1100 + i * 70)
          })
          // 6. Tagline appears, intro done
          setTimeout(() => {
            setTaglineVisible(true)
            setTimeout(() => setIntroDone(true), 600)
          }, 2400)
        }
      }, 60)
    }, 2200)

    return () => {
      clearTimeout(t1); clearTimeout(t2)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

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

  return (
    <main style={{ background: '#fff', minHeight: '100vh' }}>

      {/* ── INTRO: full viewport, logo on top of rising grid ── */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#fff',
      }}>
        {/* 3-col grid fills entire viewport */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(5, 1fr)',
          gap: '0',
        }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} style={{
              background: CELL_COLORS[i % CELL_COLORS.length],
              opacity: visibleCells.includes(i) ? 1 : 0,
              transform: visibleCells.includes(i) ? 'translateY(0)' : 'translateY(100%)',
              transition: `opacity 0.5s ease, transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)`,
              transitionDelay: `${i * 0.03}s`,
            }} />
          ))}
        </div>

        {/* Logo centered on top of everything */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center', zIndex: 30,
          opacity: logoVisible && !logoGone ? 1 : 0,
          transition: logoGone ? 'opacity 0.8s ease' : 'opacity 1s ease',
          pointerEvents: 'none',
          mixBlendMode: visibleCells.length > 0 ? 'difference' : 'normal',
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(20px, 3.5vw, 42px)',
            fontWeight: 400,
            letterSpacing: '.35em',
            textTransform: 'uppercase',
            color: '#fff',
          }}>Mobinebaadi</p>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(10px, 1.2vw, 15px)',
            fontWeight: 300,
            letterSpacing: '.55em',
            textTransform: 'uppercase',
            color: '#fff',
            opacity: 0.7,
            marginTop: '10px',
          }}>Films</p>
        </div>

        {/* Counter bottom left */}
        <div style={{
          position: 'absolute', bottom: '36px', left: '40px',
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '11px', letterSpacing: '.22em', color: '#999',
          zIndex: 30,
          opacity: counterVisible ? 1 : 0,
          transition: 'opacity 0.4s',
          mixBlendMode: 'difference',
        }}>
          {counter}%
        </div>
      </div>

      {/* ── TAGLINE MARQUEE ── */}
      <div style={{
        width: '100%', overflow: 'hidden',
        padding: '52px 0',
        borderTop: '1px solid #e8e8e8',
        borderBottom: '1px solid #e8e8e8',
        background: '#fff',
        opacity: taglineVisible ? 1 : 0,
        transition: 'opacity 1s ease',
      }}>
        <div style={{
          display: 'flex', whiteSpace: 'nowrap',
          animation: 'marquee 22s linear infinite',
        }}>
          {[...Array(4)].map((_, r) => (
            <span key={r} style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(40px, 6.5vw, 92px)',
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#111',
              letterSpacing: '-.02em',
              lineHeight: 1,
              padding: '0 52px',
              flexShrink: 0,
            }}>
              {r % 2 === 0 ? 'WEDDINGS CAPTURED FOREVER' : 'EVERY LOVE STORY DESERVES ITS FILM'}
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN WEDDING GRID ── */}
      <section style={{ background: '#fff' }}>
        <div style={{
          padding: '72px 40px 44px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          borderBottom: '1px solid #e8e8e8',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ display: 'block', width: '28px', height: '1px', background: '#bbb' }} />
            <span style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '11px', letterSpacing: '.22em', textTransform: 'uppercase', color: '#999',
            }}>Selected Weddings</span>
          </div>
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '13px', color: '#999', fontStyle: 'italic',
          }}>{weddings.length} Films</span>
        </div>

        {/* 3×5 grid — full width, no gaps, tall cells */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0',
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

        {/* CTA */}
        <div style={{
          padding: '80px 40px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderTop: '1px solid #e8e8e8',
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300,
            lineHeight: 1.1, color: '#111',
          }}>
            Ready to tell<br /><em>your story?</em>
          </p>
          <Link href="/contact" style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '12px', letterSpacing: '.2em', textTransform: 'uppercase',
            color: '#111', border: '1px solid #111', padding: '14px 32px',
            display: 'inline-block', transition: 'background .25s, color .25s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background='#111'; e.currentTarget.style.color='#fff' }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#111' }}
          >Get in touch</Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #e8e8e8', padding: '28px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: '#fff',
      }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 300, color: '#111' }}>
          Mobinebaadi Films
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Instagram','YouTube','Vimeo'].map(s => (
            <a key={s} href="#" style={{
              fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase',
              color: '#999', transition: 'color .2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color='#111')}
            onMouseLeave={e => (e.currentTarget.style.color='#999')}
            >{s}</a>
          ))}
        </div>
        <span style={{ fontSize: '11px', color: '#bbb' }}>© {new Date().getFullYear()} Mobin Ebadi</span>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&display=swap');
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>
    </main>
  )
}

function WeddingCell({ wedding, index, isHovered, onMouseEnter, onMouseLeave, videoRef }: {
  wedding: (typeof weddings)[0]; index: number; isHovered: boolean;
  onMouseEnter: ()=>void; onMouseLeave: ()=>void; videoRef: (el: HTMLVideoElement|null)=>void
}) {
  return (
    <Link href={`/wedding/${wedding.slug}`} style={{
      display: 'block', position: 'relative',
      height: '60vh',
      background: wedding.coverColor, overflow: 'hidden',
      textDecoration: 'none',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      borderRight: index % 3 !== 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
    }}
    onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 60% 40%, ${wedding.coverColor} 0%, #000 100%)`,
        opacity: isHovered ? 0.4 : 0.85, transition: 'opacity .5s',
      }} />
      <video ref={videoRef} muted loop playsInline preload="none" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', opacity: isHovered ? 1 : 0, transition: 'opacity .6s',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.65) 25%, transparent 65%)',
      }} />

      <span style={{
        position: 'absolute', top: '20px', left: '20px',
        fontFamily: "'Cormorant Garamond', serif", fontSize: '11px',
        letterSpacing: '.14em', color: 'rgba(255,255,255,0.3)',
      }}>{String(index+1).padStart(2,'0')}</span>

      {isHovered && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '52px', height: '52px',
          border: '1px solid rgba(255,255,255,0.6)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width:0, height:0, borderTop:'8px solid transparent', borderBottom:'8px solid transparent', borderLeft:'13px solid rgba(255,255,255,0.85)', marginLeft:'4px' }} />
        </div>
      )}

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px',
        transform: isHovered ? 'translateY(0)' : 'translateY(6px)', transition: 'transform .35s',
      }}>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(20px, 2.2vw, 30px)',
          fontWeight: 300, color: '#fff', lineHeight: 1.2, marginBottom: '5px',
        }}>{wedding.couple}</p>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: '11px',
          letterSpacing: '.16em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
          opacity: isHovered ? 1 : 0, transition: 'opacity .3s .05s',
        }}>{wedding.location} — {wedding.date}</p>
      </div>
    </Link>
  )
}
