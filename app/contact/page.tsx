'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main style={{
      background: 'var(--white)',
      minHeight: '100vh',
      paddingTop: '120px',
    }}>
      <div style={{ padding: '0 40px 80px' }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '11px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(0,0,0,0.35)',
          marginBottom: '48px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <span style={{ display: 'inline-block', width: '24px', height: '1px', background: 'rgba(0,0,0,0.35)' }} />
          Contact
        </p>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(48px, 8vw, 96px)',
          fontWeight: 300,
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          marginBottom: '80px',
        }}>
          Let's create<br />
          <em style={{ fontStyle: 'italic' }}>something</em><br />
          remarkable.
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '64px',
        }}>
          {/* Info */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {[
                { l: 'Email', v: 'management@mobinebaadi.com', href: 'mailto:management@mobinebaadi.com' },
                { l: 'Phone', v: '+90 554 278 9019', href: 'tel:+905542789019' },
                { l: 'Based in', v: 'Istanbul, Turkey', href: undefined },
                { l: 'Available', v: 'Worldwide', href: undefined },
                { l: 'Instagram', v: '@mobinebaadi', href: 'https://instagram.com' },
              ].map(item => (
                <div key={item.l} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '20px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}>
                  <span style={{
                    fontSize: '11px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(0,0,0,0.35)',
                  }}>{item.l}</span>
                  {item.href ? (
                    <a href={item.href} style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '16px',
                      fontWeight: 400,
                      color: 'var(--black)',
                      borderBottom: '1px solid transparent',
                      transition: 'border-color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderBottomColor = 'rgba(0,0,0,0.4)')}
                    onMouseLeave={e => (e.currentTarget.style.borderBottomColor = 'transparent')}
                    >{item.v}</a>
                  ) : (
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 400 }}>{item.v}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          {sent ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '16px',
            }}>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 300,
                fontStyle: 'italic',
              }}>Message received.</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: 'rgba(0,0,0,0.5)', lineHeight: 1.7 }}>
                Thank you — Mobin will be in touch soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handle} style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Full name' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                { id: 'type', label: 'Project Type', type: 'text', placeholder: 'Wedding / Event / Commercial' },
              ].map(field => (
                <div key={field.id} style={{
                  padding: '16px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}>
                  <label htmlFor={field.id} style={{
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(0,0,0,0.35)',
                  }}>{field.label}</label>
                  <input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.id as keyof typeof form]}
                    onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                    required
                    style={{
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      fontFamily: 'var(--font-display)',
                      fontSize: '17px',
                      fontWeight: 300,
                      color: 'var(--black)',
                      cursor: 'none',
                    }}
                  />
                </div>
              ))}
              <div style={{
                padding: '16px 0',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}>
                <label htmlFor="message" style={{
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(0,0,0,0.35)',
                }}>Message</label>
                <textarea
                  id="message"
                  placeholder="Tell me about your wedding..."
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  required
                  rows={4}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'var(--font-display)',
                    fontSize: '17px',
                    fontWeight: 300,
                    color: 'var(--black)',
                    resize: 'none',
                    cursor: 'none',
                  }}
                />
              </div>

              <button type="submit" style={{
                marginTop: '32px',
                alignSelf: 'flex-start',
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--black)',
                background: 'transparent',
                border: '1px solid rgba(0,0,0,0.25)',
                padding: '14px 36px',
                cursor: 'none',
                transition: 'background 0.25s, color 0.25s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--black)'
                e.currentTarget.style.color = 'var(--white)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--black)'
              }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      <footer style={{
        borderTop: '1px solid rgba(0,0,0,0.08)',
        padding: '28px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 300 }}>Mobinebaadi Films</span>
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.3)' }}>Istanbul, Turkey</span>
      </footer>
    </main>
  )
}
