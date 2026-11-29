import React from 'react';

interface VesselStudioProps {
  onConfigureClick?: () => void;
}

export const VesselStudio: React.FC<VesselStudioProps> = ({
  onConfigureClick = () => {
    const el = document.getElementById('multipacks') || document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}) => {
  return (
    <section className="vessel-studio-dark-section" id="bottle-studio">
      <div className="container">
        <div className="vessel-dark-card">
          <div className="vessel-dark-grid">
            {/* Left Column: Clean Editorial Narrative */}
            <div className="vessel-dark-content">
              <span className="vessel-dark-badge">European Flint Glass • 3D Studio</span>
              <h2 className="vessel-dark-title">
                Designed for Purity.<br />
                <span className="text-cyan-gradient">Crafted for Taste.</span>
              </h2>

              <p className="vessel-dark-lead">
                Every bottle of ZAHH is formed from premium, 100% infinitely recyclable European flint glass. The weighted silhouette protects the delicate water structure from thermal fluctuations and ambient light degradation.
              </p>

              <div className="vessel-dark-features">
                <div className="vessel-feature-row">
                  <div className="feature-check-icon">✓</div>
                  <div>
                    <strong>100% Infinitely Recyclable Glass</strong>
                    <p>Heavy base provides stability and thermal mass to sustain 4.0°C chill.</p>
                  </div>
                </div>

                <div className="vessel-feature-row">
                  <div className="feature-check-icon">✓</div>
                  <div>
                    <strong>Hermetic Borosilicate Sealing</strong>
                    <p>Prevents ambient atmospheric gas exchange and locks in pure nascent ozone.</p>
                  </div>
                </div>

                <div className="vessel-feature-row">
                  <div className="feature-check-icon">✓</div>
                  <div>
                    <strong>Tactile Micro-Fluted Contours</strong>
                    <p>Positive finger purchase even under ice-cold condensation beads.</p>
                  </div>
                </div>
              </div>

              <div className="vessel-dark-actions">
                <button onClick={onConfigureClick} className="btn btn-primary">
                  Configure Reserve Cases &rarr;
                </button>
              </div>
            </div>

            {/* Right Column: Interactive 3D Orbit Model */}
            <div className="vessel-dark-viewer-wrapper">
              <div className="vessel-3d-frame">
                <iframe
                  src="/images/3d_viewer/zahh_bottle_3d.html"
                  title="ZAHH Interactive 3D Bottle"
                  className="vessel-3d-iframe"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
