'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { weddings } from '@/lib/weddings'

const COLORS = [
  '#1a1a1a','#2d2d2d','#3a3a3a','#c9c4bc','#b5b0a8','#d4d0c9',
  '#bfbab3','#c5c0b8','#b8b3ab','#cdc8c0','#c2bdb5','#bbb6ae','#c8c3bb','#444','#888'
]

type Phase = 'white'|'counting'|'scattered'|'snapping'|'done'

export default function HomePage() {
  const [phase, setPhase] = useState<Phase>('white')
  const [counter, setCounter] = useState(0)
  const [logoVisible, setLogoVisible] = useState(false)
  const [taglineVisible, setTaglineVisible] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  useEffect(() => {
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []

    const t = (fn: ()=>void, ms: number) => {
      const id = setTimeout(() => { if (!cancelled) fn() }, ms)
      timers.push(id)
    }

    t(() => setLogoVisible(true), 300)
    t(() => setPhase('counting'), 2000)

    let pct = 0
    let interval: ReturnType<typeof setInterval> | null = null
    const startInterval = setTimeout(() => {
      if (cancelled) return
      interval = setInterval(() => {
        if (cancelled) { clearInterval(interval!); return }
        pct += 2
        setCounter(Math.min(pct, 100))
        if (pct >= 100) {
          clearInterval(interval!)
          if (!cancelled) {
            setPhase('scattered')
            t(() => setPhase('snapping'), 1400)
            t(() => { setPhase('done'); setTaglineVisible(true) }, 2600)
          }
        }
      }, 55)
    }, 2000)

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      clearTimeout(startInterval)
      if (interval) clearInterval(interval)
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

  const showIntro = phase !== 'done'

  // Scattered card positions: [left%, top%, width%, height%, rotation]
  const scattered: [number,number,number,number,number][] = [
    [4,  6,  30, 46, -3],
    [36, 1,  30, 50,  2],
    [66, 4,  28, 44, -1],
    [6,  50, 28, 42,  3],
    [37, 52, 30, 44, -2],
    [65, 48, 29, 46,  2],
  ]

  return (
    <main style={{ background: '#fff', minHeight: '100vh', fontFamily: "'Archivo', sans-serif" }}>

      {/* INTRO */}
      {showIntro && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 50,
          background: '#fff', overflow: 'hidden',
        }}>
          {scattered.map(([lx, ly, w, h, rot], i) => {
            const col = i % 3
            const row = Math.floor(i / 3)
            const gridLeft = (col / 3) * 100
            const gridTop = (row / 2) * 100

            let left = lx, top = '110', width = w, height = h,
                transform = `rotate(${rot}deg)`, opacity = 0, radius = '2px'

            if (phase === 'scattered') {
              left = lx; top = String(ly); width = w; height = h
              transform = `rotate(${rot}deg)`; opacity = 1; radius = '2px'
            } else if (phase === 'snapping' || phase === 'done') {
              left = gridLeft; top = String(gridTop); width = 33.333; height = 50
              transform = 'rotate(0deg)'; opacity = 1; radius = '0px'
            }

            return (
              <div key={i} style={{
                position: 'absolute',
                left: `${left}%`,
                top: `${top}%`,
                width: `${width}%`,
                height: `${height}%`,
                background: COLORS[i * 2],
                borderRadius: radius,
                transform,
                opacity,
                transition: phase === 'scattered'
                  ? `opacity 0.5s ${i*0.08}s, transform 0.6s ${i*0.08}s, left 0.6s ${i*0.08}s, top 0.6s ${i*0.08}s`
                  : phase === 'snapping'
                  ? `all 0.85s cubic-bezier(0.77,0,0.175,1) ${col*0.06}s`
                  : 'none',
              }} />
            )
          })}

          {/* Logo */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            textAlign: 'center', zIndex: 10,
            opacity: logoVisible && phase !== 'snapping' ? 1 : 0,
            transition: phase === 'snapping' ? 'opacity 0.5s' : 'opacity 1s',
            pointerEvents: 'none',
          }}>
            <p style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(28px,5vw,64px)',
              fontWeight: 900, letterSpacing: '-.01em',
              textTransform: 'uppercase', color: '#111', lineHeight: 1,
            }}>Mobinebaadi</p>
            <p style={{
              fontFamily: "'Archivo', sans-serif",
              fontSize: 'clamp(11px,1.2vw,15px)',
              fontWeight: 400, letterSpacing: '.5em',
              textTransform: 'uppercase', color: '#888', marginTop: '10px',
            }}>Films</p>
          </div>

          {/* Counter */}
          <div style={{
            position: 'absolute', bottom: '32px', left: '36px', zIndex: 10,
            fontFamily: "'Archivo', sans-serif",
            fontSize: '11px', letterSpacing: '.2em', color: '#bbb',
            opacity: phase === 'counting' || phase === 'scattered' ? 1 : 0,
            transition: 'opacity 0.4s',
          }}>{counter}%</div>
        </div>
      )}

      {/* TAGLINE MARQUEE */}
      <div style={{
        width: '100%', overflow: 'hidden',
        padding: '48px 0',
        borderBottom: '1px solid #e8e8e8',
        opacity: taglineVisible ? 1 : 0,
        transition: 'opacity 1s',
      }}>
        <div style={{
          display: 'flex', whiteSpace: 'nowrap',
          animation: 'marquee 24s linear infinite',
        }}>
          {[...Array(6)].map((_, r) => (
            <span key={r} style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(36px,6vw,88px)',
              fontWeight: 900, textTransform: 'uppercase',
              color: '#111', letterSpacing: '-.02em',
              lineHeight: 1, padding: '0 48px', flexShrink: 0,
            }}>
              {r % 2 === 0 ? 'WEDDINGS CAPTURED FOREVER' : 'EVERY LOVE STORY DESERVES ITS FILM'}
            </span>
          ))}
        </div>
      </div>

      {/* SECTION HEADER */}
      <div style={{
        padding: '64px 40px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        borderBottom: '1px solid #e8e8e8',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span style={{ display: 'block', width: '28px', height: '1px', background: '#bbb' }} />
          <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: '11px', letterSpacing: '.2em', textTransform: 'uppercase', color: '#999', fontWeight: 400 }}>
            Selected Weddings
          </span>
        </div>
        <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: '13px', color: '#999', fontWeight: 300 }}>
          {weddings.length} Films
        </span>
      </div>

      {/* WEDDING GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)' }}>
        {weddings.map((w, i) => (
          <WeddingCell key={w.id} wedding={w} index={i}
            isHovered={hoveredId === w.id}
            onMouseEnter={() => handleMouseEnter(w.id)}
            onMouseLeave={() => handleMouseLeave(w.id)}
            videoRef={(el) => { videoRefs.current[w.id] = el }}
          />
        ))}
      </div>

      {/* CTA */}
      <div style={{
        padding: '80px 40px', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        borderTop: '1px solid #e8e8e8',
      }}>
        <p style={{
          fontFamily: "'Archivo', sans-serif",
          fontSize: 'clamp(28px,4vw,52px)', fontWeight: 300,
          lineHeight: 1.1, color: '#111',
        }}>Ready to tell<br /><em>your story?</em></p>
        <Link href="/contact" style={{
          fontFamily: "'Archivo', sans-serif", fontSize: '11px',
          letterSpacing: '.2em', textTransform: 'uppercase',
          color: '#111', border: '1px solid #111', padding: '14px 32px',
          display: 'inline-block', transition: 'background .25s,color .25s', fontWeight: 400,
        }}
        onMouseEnter={e=>{e.currentTarget.style.background='#111';e.currentTarget.style.color='#fff'}}
        onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#111'}}
        >Get in touch</Link>
      </div>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid #e8e8e8', padding: '28px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: '15px', fontWeight: 900, color: '#111' }}>
          Mobinebaadi Films
        </span>
        <div style={{ display: 'flex', gap: '24px' }}>
          {['Instagram','YouTube','Vimeo'].map(s => (
            <a key={s} href="#" style={{
              fontFamily: "'Archivo', sans-serif", fontSize: '11px',
              letterSpacing: '.14em', textTransform: 'uppercase',
              color: '#999', fontWeight: 400, transition: 'color .2s',
            }}
            onMouseEnter={e=>(e.currentTarget.style.color='#111')}
            onMouseLeave={e=>(e.currentTarget.style.color='#999')}
            >{s}</a>
          ))}
        </div>
        <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: '11px', color: '#bbb', fontWeight: 300 }}>
          © {new Date().getFullYear()} Mobin Ebadi
        </span>
      </footer>

      <style>{`
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
      `}</style>
    </main>
  )
}

function WeddingCell({ wedding, index, isHovered, onMouseEnter, onMouseLeave, videoRef }: {
  wedding: (typeof weddings)[0]; index: number; isHovered: boolean;
  onMouseEnter:()=>void; onMouseLeave:()=>void; videoRef:(el:HTMLVideoElement|null)=>void
}) {
  return (
    <Link href={`/wedding/${wedding.slug}`} style={{
      display: 'block', position: 'relative', height: '60vh',
      background: wedding.coverColor, overflow: 'hidden', textDecoration: 'none',
      borderRight: index%3!==2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}
    onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    >
      <div style={{
        position:'absolute',inset:0,
        background:`radial-gradient(ellipse at 60% 40%,${wedding.coverColor} 0%,#000 100%)`,
        opacity: isHovered ? 0.4 : 0.85, transition:'opacity .5s',
      }}/>
      <video ref={videoRef} muted loop playsInline preload="none" style={{
        position:'absolute',inset:0,width:'100%',height:'100%',
        objectFit:'cover',opacity:isHovered?1:0,transition:'opacity .6s',
      }}/>
      <div style={{
        position:'absolute',inset:0,
        background:'linear-gradient(to top,rgba(0,0,0,0.65) 25%,transparent 65%)',
      }}/>
      <span style={{
        position:'absolute',top:'20px',left:'20px',
        fontFamily:"'Archivo',sans-serif",fontSize:'11px',
        letterSpacing:'.12em',color:'rgba(255,255,255,0.3)',fontWeight:300,
      }}>{String(index+1).padStart(2,'0')}</span>

      {isHovered && (
        <div style={{
          position:'absolute',top:'50%',left:'50%',
          transform:'translate(-50%,-50%)',width:'52px',height:'52px',
          border:'1px solid rgba(255,255,255,0.6)',borderRadius:'50%',
          display:'flex',alignItems:'center',justifyContent:'center',
        }}>
          <div style={{width:0,height:0,borderTop:'8px solid transparent',
            borderBottom:'8px solid transparent',
            borderLeft:'13px solid rgba(255,255,255,0.85)',marginLeft:'4px'}}/>
        </div>
      )}

      <div style={{
        position:'absolute',bottom:0,left:0,right:0,padding:'24px',
        transform:isHovered?'translateY(0)':'translateY(6px)',transition:'transform .35s',
      }}>
        <p style={{
          fontFamily:"'Archivo',sans-serif",
          fontSize:'clamp(16px,1.8vw,24px)',
          fontWeight:400,color:'#fff',lineHeight:1.2,marginBottom:'5px',
        }}>{wedding.couple}</p>
        <p style={{
          fontFamily:"'Archivo',sans-serif",fontSize:'11px',
          letterSpacing:'.14em',textTransform:'uppercase',
          color:'rgba(255,255,255,0.5)',fontWeight:300,
          opacity:isHovered?1:0,transition:'opacity .3s .05s',
        }}>{wedding.location} — {wedding.date}</p>
      </div>
    </Link>
  )
}
