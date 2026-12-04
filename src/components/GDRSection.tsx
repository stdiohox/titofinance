import TitoGallery from '@/components/TitoGallery'

const portfolios = [
  {
    letter: 'G',
    title: 'Growth Portfolio',
    objective: 'Aggressive long-term capital appreciation',
    coreAssets: 'Stocks, equity funds, ETFs, small business equity',
    bestFor: 'Longer time horizons that can ride out market swings',
    bg: '#1A3A16',
    letterColor: '#C9A84C',
    titleColor: 'white',
    labelColor: 'rgba(255,255,255,0.4)',
    bodyColor: 'rgba(255,255,255,0.7)',
    dividerColor: 'rgba(255,255,255,0.12)',
    bestForColor: 'rgba(248,245,238,0.8)',
  },
  {
    letter: 'D',
    title: 'Dividend Portfolio',
    objective: 'Steady, recurring passive income',
    coreAssets: 'Dividend-paying stocks, REITs, income-focused funds',
    bestFor: 'Investors who want regular cash flow alongside growth',
    bg: '#C9A84C',
    letterColor: '#1A3A16',
    titleColor: '#1A3A16',
    labelColor: 'rgba(26,58,22,0.55)',
    bodyColor: 'rgba(26,58,22,0.85)',
    dividerColor: 'rgba(26,58,22,0.2)',
    bestForColor: '#1A3A16',
  },
  {
    letter: 'R',
    title: 'Retirement Portfolio',
    objective: 'Capital preservation & predictable income',
    coreAssets: 'Bonds, T-bills, balanced / retirement-focused funds',
    bestFor: 'Those nearing or planning for retirement',
    bg: '#1A3A16',
    letterColor: '#C9A84C',
    titleColor: 'white',
    labelColor: 'rgba(255,255,255,0.4)',
    bodyColor: 'rgba(255,255,255,0.7)',
    dividerColor: 'rgba(255,255,255,0.12)',
    bestForColor: 'rgba(248,245,238,0.8)',
  },
]

export default function GDRSection() {
  return (
    <section id="gdr" className="bg-[#F8F5EE] px-6 py-24">
      <div className="max-w-[88rem] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left */}
        <div>
          <span data-reveal style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '11px',
            color: '#C9A84C',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            display: 'block',
            marginBottom: '1rem'
          }}>
            The Framework
          </span>

          <h2 data-reveal style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.5rem, 4vw, 4.5rem)',
            fontWeight: 500,
            letterSpacing: '-0.03em',
            color: '#0D0D0D',
            lineHeight: 1.05,
            marginBottom: '1.25rem'
          }}>
            Tito's GDR Strategy
          </h2>

          <p data-reveal style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)',
            color: '#2D5A27',
            lineHeight: 1.4,
            maxWidth: '460px',
            marginBottom: '1.5rem'
          }}>
            A portfolio strategy that splits your money across three purpose-built buckets — each with a different job to do.
          </p>

          <p data-reveal className="text-base" style={{
            fontFamily: 'DM Sans, sans-serif',
            color: '#6B6B6B',
            lineHeight: 1.75,
            maxWidth: '420px',
            marginBottom: '2rem'
          }}>
            GDR is not just an acronym — it's a complete wealth system. Every naira or dollar you earn gets assigned a job: grow it aggressively, collect income from it steadily, or protect it for the future. Three portfolios. One plan. Built to last.
          </p>

          <button
            data-reveal
            className="inline-flex items-center gap-3 rounded-full transition-colors duration-200"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: '#2D5A27',
              color: 'white',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.95rem',
              fontWeight: 500,
              paddingLeft: '1.75rem',
              paddingRight: '0.375rem',
              paddingTop: '0.5rem',
              paddingBottom: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#1A3A16')}
            onMouseLeave={e => (e.currentTarget.style.background = '#2D5A27')}
          >
            Learn the Strategy
            <span style={{
              background: 'white',
              borderRadius: '9999px',
              padding: '0.4rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D0D0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </button>

          <br />
          <a
            href="https://chat.whatsapp.com/Dwp6V8eKyGR3xgBhiO86Q5?s=cl&p=a&mlu=4&ilr=4&iam=2"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '16px',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '14px',
              color: '#2D5A27',
              textDecoration: 'none',
              letterSpacing: '0.02em',
              opacity: 0.85
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="#25D366"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Chat with Tito on WhatsApp →
          </a>

          {/* Evidence for the "15 countries" line this page already makes
              twice. Sits under the WhatsApp link, inside the left column. */}
          <TitoGallery />
        </div>

        {/* Right — portfolio cards */}
        <div data-cards className="flex flex-col gap-4">
          {portfolios.map((p) => (
            <div
              key={p.letter}
              data-card
              className="rounded-2xl p-7"
              style={{ background: p.bg }}
            >
              <span style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '3.5rem',
                fontWeight: 500,
                color: p.letterColor,
                lineHeight: 1,
                display: 'block',
                marginBottom: '0.5rem'
              }}>
                {p.letter}
              </span>

              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: p.titleColor,
                letterSpacing: '-0.01em',
                marginBottom: '1.25rem'
              }}>
                {p.title}
              </h3>

              <div style={{ marginBottom: '1rem' }}>
                <span style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '10px',
                  color: p.labelColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  display: 'block',
                  marginBottom: '0.3rem'
                }}>
                  Objective
                </span>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.9rem',
                  color: p.bodyColor,
                  lineHeight: 1.6
                }}>
                  {p.objective}
                </p>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '10px',
                  color: p.labelColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  display: 'block',
                  marginBottom: '0.3rem'
                }}>
                  Core Assets
                </span>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.9rem',
                  color: p.bodyColor,
                  lineHeight: 1.6
                }}>
                  {p.coreAssets}
                </p>
              </div>

              <div style={{ height: '1px', background: p.dividerColor, marginBottom: '1rem' }} />

              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontStyle: 'italic',
                fontSize: '1.05rem',
                color: p.bestForColor,
                lineHeight: 1.45
              }}>
                Best for: {p.bestFor}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
