'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '28px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'opacity 0.4s',
      }}>
        <Link href="/" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '13px',
          fontWeight: 400,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--black)',
          opacity: scrolled ? 1 : 0,
          transition: 'opacity 0.5s',
          pointerEvents: scrolled ? 'auto' : 'none',
        }}>
          Mobinebaadi
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Link href="/contact" style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--black)',
            opacity: 0.5,
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
          >
            Contact
          </Link>

          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              padding: '4px',
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block',
                width: i === 1 ? (menuOpen ? '24px' : '16px') : '24px',
                height: '1px',
                background: 'var(--black)',
                transition: 'width 0.3s, transform 0.35s, opacity 0.3s',
                transform: menuOpen
                  ? i === 0 ? 'translateY(6px) rotate(45deg)'
                  : i === 2 ? 'translateY(-6px) rotate(-45deg)'
                  : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Full-screen menu overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--black)',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        padding: '120px 40px 48px',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.65s cubic-bezier(0.77, 0, 0.175, 1)',
      }}>
        {/* Close button */}
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'absolute',
            top: '28px',
            right: '40px',
            background: 'none',
            border: 'none',
            cursor: 'none',
            padding: '8px',
          }}
        >
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            color: 'var(--white)',
            letterSpacing: '0.1em',
          }}>CLOSE</span>
        </button>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px' }}>
          {[
            { label: 'Weddings', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Commercial', href: '/commercial' },
            { label: 'Contact', href: '/contact' },
          ].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="menu-link"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(52px, 9vw, 100px)',
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: '-0.01em',
                color: 'var(--white)',
                display: 'block',
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: menuOpen ? 1 : 0,
                transition: `transform 0.6s ${0.1 + i * 0.07}s var(--ease-out), opacity 0.6s ${0.1 + i * 0.07}s, color 0.3s`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'scale(1.05)'
                e.currentTarget.style.color = 'var(--white)'
                document.querySelectorAll('.menu-link').forEach(el => {
                  if (el !== e.currentTarget) (el as HTMLElement).style.color = 'var(--gray-600)'
            
                })
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'scale(1)'
                document.querySelectorAll('.menu-link').forEach(el => {
                  (el as HTMLElement).style.color = 'var(--white)'
                })
              }}
            >
              <span style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: '16px',
              }}>
                <span style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--gray-400)', fontFamily: 'var(--font-body)', fontStyle: 'normal' }}>
                  0{i + 1}
                </span>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          opacity: menuOpen ? 1 : 0,
          transition: 'opacity 0.5s 0.5s',
        }}>
          <div>
            <p style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: '6px' }}>Based in</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 400 }}>Istanbul, Turkey</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '14px', color: 'var(--gray-400)', marginTop: '2px' }}>Available worldwide</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '12px', color: 'var(--gray-600)', marginTop: '12px' }}>+90 532 123 45 67</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '12px', color: 'var(--gray-600)' }}>mobin@mobinebaadi.com</p>
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Instagram', 'YouTube', 'Vimeo'].map(social => (
              <a key={social} href="#" style={{
                fontSize: '11px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--gray-400)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-400)')}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
