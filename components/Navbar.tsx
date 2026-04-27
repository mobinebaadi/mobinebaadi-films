'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const show = () => setVisible(true)
    window.addEventListener('intro-done', show)
    return () => window.removeEventListener('intro-done', show)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navItems = [
    { label: 'Weddings', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Commercial', href: '/commercial' },
  ]

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '28px 44px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease',
        pointerEvents: visible ? 'auto' : 'none',
        mixBlendMode: 'difference',
      }}>
        <Link href="/" style={{
          fontFamily: "'Marcellus', serif",
          fontSize: '22px',
          letterSpacing: '.06em',
          textTransform: 'uppercase',
          color: '#fff',
          lineHeight: 1,
        }}>
          Mobinebaadi
          <span style={{
            display: 'block',
            fontFamily: "'Jost', sans-serif",
            fontSize: '11px', fontWeight: 300,
            letterSpacing: '.35em', color: 'rgba(255,255,255,0.6)',
            marginTop: '3px',
          }}>Films</span>
        </Link>

        <button onClick={() => setMenuOpen(v => !v)}
          aria-label="Open menu"
          style={{
            background: 'none', border: 'none', cursor: 'none',
            fontFamily: "'Jost', sans-serif",
            fontSize: '18px', fontWeight: 700,
            letterSpacing: '.18em', textTransform: 'uppercase',
            color: '#fff', padding: 0,
            opacity: menuOpen ? 0 : 1,
            transition: 'opacity 0.3s',
          }}>
          MENU
        </button>
      </nav>

      {/* Full-screen menu overlay */}
      <div style={{
        position: 'fixed', inset: 0, background: '#111', zIndex: 90,
        display: 'flex', flexDirection: 'column',
        padding: '28px 44px 44px',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.65s cubic-bezier(0.77,0,0.175,1)',
      }}>
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          {/* Logo white, blend difference */}
          <span style={{
            fontFamily: "'Marcellus', serif",
            fontSize: '22px',
            letterSpacing: '.06em', textTransform: 'uppercase',
            color: '#fff', lineHeight: 1,
            mixBlendMode: 'difference',
          }}>
            Mobinebaadi
            <span style={{
              display: 'block',
              fontFamily: "'Jost', sans-serif",
              fontSize: '11px', fontWeight: 300,
              letterSpacing: '.35em', color: 'rgba(255,255,255,0.4)',
              marginTop: '3px',
            }}>Films</span>
          </span>

          {/* CLOSE — smaller */}
          <button onClick={() => setMenuOpen(false)} style={{
            background: 'none', border: 'none', cursor: 'none',
            fontFamily: "'Jost', sans-serif",
            fontSize: 'clamp(20px, 2.5vw, 30px)',
            fontWeight: 700, letterSpacing: '.18em',
            textTransform: 'uppercase', color: '#fff',
            padding: 0, lineHeight: 1, transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.4')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >CLOSE</button>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          onMouseLeave={() => setHoveredItem(null)}
        >
          {navItems.map((item, i) => {
            const isHov = hoveredItem === item.label
            const isDim = hoveredItem !== null && !isHov
            return (
              <Link key={item.href} href={item.href} style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: isHov ? 'clamp(50px, 9vw, 108px)' : 'clamp(46px, 8.5vw, 100px)',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '.02em',
                textTransform: 'uppercase',
                color: isDim ? 'rgba(255,255,255,0.2)' : '#fff',
                display: 'flex', alignItems: 'center', gap: '18px',
                transform: menuOpen ? 'translateY(0)' : 'translateY(24px)',
                opacity: menuOpen ? 1 : 0,
                transition: `transform 0.55s ${0.08 + i * 0.06}s cubic-bezier(0.25,0.46,0.45,0.94),
                             opacity 0.55s ${0.08 + i * 0.06}s,
                             color 0.2s, font-size 0.2s`,
              }}
              onMouseEnter={() => setHoveredItem(item.label)}
              >
                <span style={{
                  width: isHov ? '9px' : '6px',
                  height: isHov ? '9px' : '6px',
                  borderRadius: '50%',
                  background: isDim ? 'rgba(255,255,255,0.2)' : '#fff',
                  display: 'inline-block', flexShrink: 0,
                  transition: 'all 0.2s', marginBottom: '6px',
                }} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          opacity: menuOpen ? 1 : 0, transition: 'opacity 0.4s 0.4s',
        }}>
          {/* Left — location */}
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '6px', fontWeight: 300 }}>Based in</p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '15px', color: '#fff', fontWeight: 300 }}>Istanbul, Turkey</p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginTop: '2px', fontWeight: 300 }}>Available worldwide</p>
          </div>

          {/* Right — contact + socials */}
          <div style={{ textAlign: 'right' }}>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '15px', letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '10px', fontWeight: 400 }}>Contact Us</p>
              <a href="mailto:management@mobinebaadi.com" style={{
                display: 'block', fontFamily: "'Jost', sans-serif", fontSize: '16px',
                color: '#fff', fontWeight: 300, letterSpacing: '.02em',
                marginBottom: '5px', transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.5')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >management@mobinebaadi.com</a>
              <a href="tel:+905342799414" style={{
                display: 'block', fontFamily: "'Jost', sans-serif", fontSize: '16px',
                color: '#fff', fontWeight: 300, letterSpacing: '.02em',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.5')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >+90 534 279 9414</a>
            </div>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-end' }}>
              {['Instagram', 'YouTube', 'Vimeo'].map(s => (
                <a key={s} href="#" style={{
                  fontFamily: "'Jost', sans-serif", fontSize: '11px',
                  letterSpacing: '.16em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.35)', fontWeight: 400, transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
                >{s}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
