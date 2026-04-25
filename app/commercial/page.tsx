const brands = [
  { name: 'Dyson', category: 'Beauty & Technology', year: '2023–2024' },
  { name: 'LC Waikiki', category: 'Fashion & Apparel', year: '2022–2024' },
  { name: 'Golf Tournaments', category: 'Sports Events', year: '2023' },
  { name: 'Beauty Brands', category: 'Cosmetics', year: '2022–2023' },
]

export default function CommercialPage() {
  return (
    <main style={{ background: 'var(--white)', minHeight: '100vh', paddingTop: '120px' }}>
      <div style={{ padding: '0 40px 80px' }}>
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
          Commercial
        </p>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(52px, 8vw, 96px)',
          fontWeight: 300,
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          marginBottom: '80px',
        }}>
          Brand<br />
          <em style={{ fontStyle: 'italic' }}>Stories</em>
        </h1>

        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(17px, 2vw, 22px)',
          fontWeight: 300,
          lineHeight: 1.8,
          color: 'rgba(255,255,255,0.6)',
          maxWidth: '640px',
          fontStyle: 'italic',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '48px',
          marginBottom: '64px',
        }}>
          Beyond weddings, Mobin collaborates with global brands to create campaign films, product visuals, and event coverage that demand precision and storytelling in equal measure.
        </p>

        {/* Brand list */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          {brands.map((b, i) => (
            <div key={b.name} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '32px 0',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '20px' }}>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                  0{i + 1}
                </span>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(24px, 3.5vw, 42px)',
                  fontWeight: 300,
                  letterSpacing: '-0.01em',
                }}>
                  {b.name}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '4px' }}>
                  {b.category}
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
                  {b.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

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
