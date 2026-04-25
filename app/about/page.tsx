export default function AboutPage() {
  return (
    <main style={{
      background: 'var(--white)',
      minHeight: '100vh',
      paddingTop: '120px',
    }}>
      <div style={{ padding: '0 40px' }}>
        {/* Label */}
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '11px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)',
          marginBottom: '48px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <span style={{ display: 'inline-block', width: '24px', height: '1px', background: 'rgba(255,255,255,0.35)' }} />
          About
        </p>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(52px, 9vw, 112px)',
          fontWeight: 300,
          lineHeight: 0.92,
          letterSpacing: '-0.02em',
          maxWidth: '900px',
          marginBottom: '80px',
        }}>
          Mobin<br />
          <em style={{ fontStyle: 'italic' }}>Ebadi</em>
        </h1>

        {/* Bio grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '64px',
          marginBottom: '80px',
        }}>
          <div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(18px, 2vw, 24px)',
              fontWeight: 300,
              lineHeight: 1.75,
              letterSpacing: '0.01em',
              color: 'rgba(255,255,255,0.8)',
              fontStyle: 'italic',
              marginBottom: '24px',
            }}>
              "I believe the best moments in life are never rehearsed. My job is to be present enough to catch them."
            </p>
          </div>
          <div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              lineHeight: 1.9,
              color: 'rgba(255,255,255,0.6)',
              marginBottom: '20px',
              fontWeight: 300,
            }}>
              I'm Mobin Ebadi — a professional videographer and photographer based in Istanbul, with four years of experience crafting cinematic visual stories.
            </p>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              lineHeight: 1.9,
              color: 'rgba(255,255,255,0.6)',
              marginBottom: '20px',
              fontWeight: 300,
            }}>
              My approach is quiet and observational. The camera stays close without intruding. What you see on screen is exactly as it was — unposed, unscripted, real.
            </p>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              lineHeight: 1.9,
              color: 'rgba(255,255,255,0.6)',
              fontWeight: 300,
            }}>
              Beyond weddings, I collaborate with global brands — Dyson, LC Waikiki, and others — on commercial campaigns that demand the same attention to story and image.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.06)',
          marginBottom: '80px',
        }}>
          {[
            { n: '4+', l: 'Years' },
            { n: '80+', l: 'Weddings' },
            { n: '15+', l: 'Brands' },
            { n: '∞', l: 'Miles Traveled' },
          ].map(s => (
            <div key={s.l} style={{ padding: '40px 32px', background: 'var(--white)' }}>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(40px, 5vw, 64px)',
                fontWeight: 300,
                lineHeight: 1,
                marginBottom: '8px',
              }}>{s.n}</p>
              <p style={{
                fontSize: '11px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)',
              }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '28px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 300 }}>Mobinebaadi Films</span>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>Istanbul, Turkey</span>
      </footer>
    </main>
  )
}
