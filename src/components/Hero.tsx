import React from 'react';

interface HeroProps {
  onOrderClick?: () => void;
  onExplore3DClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOrderClick = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 
  onExplore3DClick = () => {
    const el = document.getElementById('bottle-studio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  } 
}) => {
  return (
    <section className="hero-clean" id="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            <span>Sub-Zero Ozonized Purity • Glacial Altitude 2,400m</span>
          </div>

          <h1 className="hero-title">
            Natural &amp; Pure <br />
            <span className="text-gradient">Drinking Water.</span>
          </h1>

          <p className="hero-subtitle">
            Filtered through 30 years of subterranean granite strata. Naturally enriched with essential electrolytes and certified 100% microplastic-free with zero chemical additives.
          </p>

          <div className="hero-stats">
            <div className="stat-pill">
              <div className="stat-pill-val">7.8 pH</div>
              <div className="stat-pill-lbl">Alkaline Balance</div>
            </div>
            <div className="stat-pill">
              <div className="stat-pill-val">210 mg/L</div>
              <div className="stat-pill-lbl">Natural Minerals</div>
            </div>
            <div className="stat-pill">
              <div className="stat-pill-val">0.00%</div>
              <div className="stat-pill-lbl">Chemical Residue</div>
            </div>
          </div>

          <div className="hero-btn-row">
            <button onClick={onOrderClick} className="btn btn-primary">
              Order ZAHH Reserve
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <button onClick={onExplore3DClick} className="btn btn-outline">
              Explore 3D Bottle
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-bg-ring"></div>
          <div className="hero-3d-wrapper">
            <iframe
              src="/images/3d_viewer/hero_3d_bottle.html"
              title="ZAHH 3D Bottle Interactive View"
              className="hero-3d-iframe"
              loading="eager"
            ></iframe>
            <div className="hero-3d-badge">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
              </svg>
              <span>Interactive 3D • Drag to Rotate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
