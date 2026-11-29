import React from 'react';

interface Props {
  onNavigate?: (path: string) => void;
}

export const SustainabilityPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Sustainability</span>
          </nav>
          <div className="subpage-hero-kicker">Planetary Stewardship</div>
          <h1 className="page-hero-title">Protecting The Natural Cradle.</h1>
          <p className="page-hero-desc">
            We extract less than 4% of the aquifer's natural flow, bottle 100% in recyclable flint glass, and transport via zero-emission electric cold-chain logistics.
          </p>
        </div>
      </section>

      {/* Electric Fleet Showcase */}
      <section className="editorial-block">
        <div className="container editorial-grid">
          <div className="editorial-media-card">
            <img 
              src="/images/38_warehouse_truck.webp" 
              alt="Zero-Emission Temperature Regulated Logistics" 
              className="editorial-img" 
            />
          </div>
          <div className="editorial-text">
            <span className="editorial-tag">Zero-Emission Logistics</span>
            <h2 className="editorial-title">100% Electric Cold-Chain Distribution</h2>
            <p className="editorial-desc">
              From our mountain distribution hub to premier Michelin dining establishments and private residences, ZAHH is transported using custom zero-emission electric fleets.
            </p>
            <p className="editorial-desc">
              Each vehicle is equipped with precision climate controls holding the water between 4°C and 8°C, preventing temperature stress and maintaining the natural mineral equilibrium.
            </p>
            <div className="editorial-actions">
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate?.('/contact-distribution')}
              >
                Distribution Network →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Eco Commitments */}
      <section className="editorial-block" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Environmental Compact</span>
            <h2 className="section-title">The Four ZAHH Eco-Commitments</h2>
            <p className="section-subtitle">Audited and certified by independent environmental and quality review boards.</p>
          </div>

          <div className="products-grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>♻️</div>
              <h3 className="product-card-name">100% Recyclable Glass</h3>
              <p className="editorial-desc" style={{ fontSize: '0.9rem', marginTop: '8px' }}>
                We strictly refuse single-use plastic bottles. Ultra-pure flint glass can be recycled infinitely without quality degradation or microplastic pollution.
              </p>
            </div>

            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>💧</div>
              <h3 className="product-card-name">Strict 4% Aquifer Cap</h3>
              <p className="editorial-desc" style={{ fontSize: '0.9rem', marginTop: '8px' }}>
                We extract less than 4% of the natural spring recharge rate, ensuring subterranean basin pressure and local mountain flora remain vibrant.
              </p>
            </div>

            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🏔️</div>
              <h3 className="product-card-name">Closed-Loop Hydro Power</h3>
              <p className="editorial-desc" style={{ fontSize: '0.9rem', marginTop: '8px' }}>
                Our bottling sanctuary operates entirely on local renewable hydroelectricity with net-zero carbon operations across all manufacturing.
              </p>
            </div>

            <div className="clean-product-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🤝</div>
              <h3 className="product-card-name">1 for 1 Clean Water Fund</h3>
              <p className="editorial-desc" style={{ fontSize: '0.9rem', marginTop: '8px' }}>
                For every case of ZAHH delivered, 100 liters of potable water are funded for drought-impacted communities worldwide through non-profit partners.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
