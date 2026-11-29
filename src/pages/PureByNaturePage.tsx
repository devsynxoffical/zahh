import React from 'react';

interface Props {
  onNavigate?: (path: string) => void;
}

export const PureByNaturePage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Pure by Nature</span>
          </nav>
          <div className="subpage-hero-kicker">Origin Philosophy</div>
          <h1 className="page-hero-title">Pure by Nature.</h1>
          <p className="page-hero-desc">
            True mineral water is not manufactured in a factory. It is crafted by nature over decades of slow geological passage, untouched by human hands.
          </p>
        </div>
      </section>

      {/* Editorial Section 1: Philosophy */}
      <section className="editorial-block">
        <div className="container editorial-grid">
          <div className="editorial-media-card">
            <img 
              src="/images/40_source_cross_section.webp" 
              alt="Untouched Natural Sanctuary" 
              className="editorial-img" 
            />
          </div>
          <div className="editorial-text">
            <span className="editorial-tag">Brand Philosophy</span>
            <h2 className="editorial-title">Pristine Wilderness, Unaltered.</h2>
            <p className="editorial-desc">
              ZAHH was born out of reverence for the untouched high mountain ecosystems. Located at 2,400 meters elevation, our source is surrounded by 5,000 hectares of strictly protected biosphere reserve.
            </p>
            <p className="editorial-desc">
              We believe the greatest luxury in hydration is what is <em>not</em> added: no artificial remineralization salts, no harsh chlorine bleaching, and no chemical stabilizers. Just pure, living ozonized water as nature intended.
            </p>
            <div className="editorial-actions">
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate?.('/our-source')}
              >
                Discover The Source →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Section 2: Four Natural Pillars */}
      <section className="editorial-block" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Guiding Principles</span>
            <h2 className="section-title">The Four Natural Pillars of ZAHH</h2>
            <p className="section-subtitle">Our unconditional commitment to biological integrity and environmental harmony.</p>
          </div>

          <div className="products-grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>🏔️</div>
              <h3 className="product-card-name">1. High Glacial Altitude</h3>
              <p className="editorial-desc" style={{ fontSize: '0.92rem', marginTop: '8px' }}>
                Sourced exclusively above the cloud inversion layer at 2,400m, completely separated from agricultural runoff and industrial particulates.
              </p>
            </div>

            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>⏳</div>
              <h3 className="product-card-name">2. 30-Year Maturation</h3>
              <p className="editorial-desc" style={{ fontSize: '0.92rem', marginTop: '8px' }}>
                Every single droplet filters through natural basalt and granite rock for three decades, acquiring a balanced ionic mineral profile.
              </p>
            </div>

            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>⚡</div>
              <h3 className="product-card-name">3. Gentle Triple-O₃ Shield</h3>
              <p className="editorial-desc" style={{ fontSize: '0.92rem', marginTop: '8px' }}>
                Sterilized with nascent oxygen ozone that returns 100% to breathable oxygen (O₂), leaving zero chemical aftertaste or halogen residuals.
              </p>
            </div>

            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>🌱</div>
              <h3 className="product-card-name">4. Zero Microplastics</h3>
              <p className="editorial-desc" style={{ fontSize: '0.92rem', marginTop: '8px' }}>
                Bottled strictly in non-leaching European flint glass, ensuring not a single synthetic polymer enters your body.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Royal Blue Banner */}
      <section className="royal-banner">
        <div className="container text-center">
          <h2>Taste the Living Ozonized Difference</h2>
          <p>Experience how authentic, slow-filtered mineral water transforms your daily wellness and cellular hydration.</p>
          <button 
            className="btn btn-white"
            onClick={() => onNavigate?.('/our-water')}
          >
            Explore Our Water Formats
          </button>
        </div>
      </section>
    </main>
  );
};
