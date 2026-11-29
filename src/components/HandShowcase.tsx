import React from 'react';

interface HandShowcaseProps {
  onConfigureClick?: () => void;
}

export const HandShowcase: React.FC<HandShowcaseProps> = ({ 
  onConfigureClick = () => {
    const el = document.getElementById('multipacks');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}) => {
  return (
    <section className="ergonomic-section" id="ergonomics">
      <div className="container">
        <div className="ergonomic-card">
          <div className="ergonomic-grid">
            <div className="ergonomic-media">
              <img
                src="/images/62_hand_500.webp"
                alt="ZAHH 500ml Held in Hand - Ergonomic Balance"
              />
            </div>

            <div className="ergonomic-content">
              <span className="section-tag">Tactile Engineering</span>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--blue-dark)', marginBottom: '16px' }}>
                Sculpted for the Human Palm
              </h2>
              <p style={{ color: 'var(--text-body)', fontSize: '1rem', lineHeight: 1.6 }}>
                Hydration should feel effortless. The ZAHH 500ml silhouette features micro-fluted cylindrical geometry engineered specifically to match the anatomical curvature of the human hand during movement.
              </p>

              <div className="ergonomic-feature-list">
                <div className="ergonomic-feature-item">
                  <div className="ergonomic-bullet-icon">1</div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--blue-dark)', marginBottom: '2px' }}>
                      Balanced Center of Mass
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                      Weighted bottom base prevents tipping and reduces wrist torque during single-hand pouring.
                    </p>
                  </div>
                </div>

                <div className="ergonomic-feature-item">
                  <div className="ergonomic-bullet-icon">2</div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--blue-dark)', marginBottom: '2px' }}>
                      Non-Slip Condensation Fluting
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                      Precision vertical micro-ridges provide positive finger purchase even when covered in icy 4°C condensation.
                    </p>
                  </div>
                </div>

                <div className="ergonomic-feature-item">
                  <div className="ergonomic-bullet-icon">3</div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--blue-dark)', marginBottom: '2px' }}>
                      Active Pocket Diameter
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                      66mm universal diameter slots securely into cycling bottle cages, running vests, and automotive consoles.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button onClick={onConfigureClick} className="btn btn-primary btn-sm">
                  Configure 500ml Packs
                </button>
                <a href="/our-bottles" className="btn btn-outline btn-sm">
                  View Technical Specs &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
