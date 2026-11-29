import React from 'react';

interface Props {
  onNavigate?: (path: string) => void;
}

export const OurSourcePage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Our Source</span>
          </nav>
          <div className="subpage-hero-kicker">Geological Genesis</div>
          <h1 className="page-hero-title">The Glacial Aquifer.</h1>
          <p className="page-hero-desc">
            Filtered through 30 years of subterranean granite, basalt, and limestone rock layers at 2,400 meters elevation in protected glacial peaks.
          </p>
        </div>
      </section>

      {/* Geology Diagram & Explanation */}
      <section className="editorial-block">
        <div className="container editorial-grid">
          <div className="editorial-media-card">
            <img 
              src="/images/40_source_cross_section.webp" 
              alt="Geological Cross-Section of ZAHH Aquifer" 
              className="editorial-img" 
            />
          </div>
          <div className="editorial-text">
            <span className="editorial-tag">Deep Hydro-Geology</span>
            <h2 className="editorial-title">400 Meters Beneath Glacial Bedrock</h2>
            <p className="editorial-desc">
              High above the tree line, pristine winter snowpack melts and percolates slowly into natural tectonic fractures. Over thirty years, water migrates downward through deep mineral-bearing rock strata before collecting in an artesian vault 400 meters beneath solid granite.
            </p>
            <p className="editorial-desc">
              This natural subterranean vault maintains a constant 4.0°C temperature year-round and completely protects the water against atmospheric contaminants or seasonal fluctuations.
            </p>

            <div className="source-stats-list">
              <div className="source-stat-row">
                <strong>Elevation: 2,400 Meters</strong>
                <p>Glacial catchment area situated high above human civilization.</p>
              </div>
              <div className="source-stat-row">
                <strong>Percolation Duration: 30 Years</strong>
                <p>Each drop bottled today began its descent into the mountain decades ago.</p>
              </div>
              <div className="source-stat-row">
                <strong>Hydrostatic Pressure: 18 Bar</strong>
                <p>Natural artesian pressure lifts the water to the springhead with zero mechanical pumping.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Sanctuary */}
      <section className="editorial-block" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container editorial-grid reverse">
          <div className="editorial-media-card">
            <img 
              src="/images/42_plant_exterior.webp" 
              alt="Glacial Sanctuary Reserve" 
              className="editorial-img" 
            />
          </div>
          <div className="editorial-text">
            <span className="editorial-tag">Sanctuary Protection</span>
            <h2 className="editorial-title">5,000 Hectares of Protected Mountain Wilderness</h2>
            <p className="editorial-desc">
              The watershed surrounding the ZAHH spring is designated an ecological protection zone. No synthetic agriculture, livestock grazing, or motorized transport is permitted within the spring perimeter.
            </p>
            <p className="editorial-desc">
              We monitor natural spring recharge continuously, capping our extraction at less than 4% of the aquifer's total natural outflow.
            </p>
            <div className="editorial-actions">
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate?.('/mineral-composition')}
              >
                Explore Mineral Composition →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
