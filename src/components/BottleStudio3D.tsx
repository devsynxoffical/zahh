import React from 'react';

interface BottleStudio3DProps {
  onConfigureClick?: () => void;
}

export const BottleStudio3D: React.FC<BottleStudio3DProps> = ({ 
  onConfigureClick = () => {
    const el = document.getElementById('multipacks');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  } 
}) => {
  return (
    <section className="editorial-block" id="bottle-studio">
      <div className="container editorial-grid reverse">
        <div className="viewer-3d-box">
          <iframe
            src="/images/3d_viewer/zahh_bottle_3d.html"
            title="ZAHH Interactive 3D Bottle"
            className="viewer-3d-iframe"
          ></iframe>
        </div>

        <div className="editorial-text">
          <span className="editorial-tag">Interactive Bottle Studio</span>
          <h2 className="editorial-title">Designed for Purity. Crafted for Taste.</h2>
          <p className="editorial-desc">
            Every bottle of ZAHH is formed from premium, 100% infinitely recyclable European flint glass. The weighted silhouette protects the delicate water structure from thermal fluctuations.
          </p>
          <p className="editorial-desc">
            <em>Rotate and zoom the 3D model above to inspect real geometric contours, borosilicate seal, and pure ozonized labeling.</em>
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
            <button onClick={onConfigureClick} className="btn btn-primary btn-sm">
              Configure Pack &amp; Cases
            </button>
            <a href="/our-bottles" className="btn btn-outline btn-sm">
              Inspect Label Anatomy &rarr;
            </a>
          </div>

          <div className="asset-download-grid" style={{ marginTop: '24px' }}>
            <a href="/images/zahh_bottle_textured.glb" download className="asset-download-card">
              <div className="asset-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <div className="asset-meta">
                <h4>Textured GLB Model</h4>
                <span>4.6 MB • Real Geometry + Materials</span>
              </div>
            </a>

            <a href="/images/3d_viewer/label_alpha.png" download className="asset-download-card">
              <div className="asset-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <div className="asset-meta">
                <h4>Master Label Graphic</h4>
                <span>Ultra-Res PNG • Alpha Film</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
