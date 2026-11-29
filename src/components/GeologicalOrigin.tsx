import React from 'react';

export const GeologicalOrigin: React.FC = () => {
  return (
    <section className="editorial-block" id="source">
      <div className="container editorial-grid">
        <div className="editorial-media-card">
          <img
            src="/images/40_source_cross_section.webp"
            alt="Ozonized Aquifer Geological Cross Section"
            className="editorial-img"
            loading="lazy"
          />
          <div className="media-caption-tag">400m Subterranean Slate Strata</div>
        </div>

        <div className="editorial-text">
          <span className="editorial-tag">Geological Origin</span>
          <h2 className="editorial-title">The 30-Year Geological Journey</h2>
          <p className="editorial-desc">
            High above in the protected glacial peaks at 2,400 meters altitude, pure virgin snowmelt begins an epic three-decade migration through dense tectonic strata of ancient granite, quartz, and slate.
          </p>
          <p className="editorial-desc">
            Naturally shielded from all human activity under 200 meters of impermeable bedrock, the water is enriched with life-essential electrolytes and pressurized in a sterile artesian basin at a perpetual 4°C.
          </p>

          <div className="geology-specs-row">
            <div className="geology-spec">
              <strong>2,400 m</strong>
              <span>Glacial Catchment</span>
            </div>
            <div className="geology-spec">
              <strong>30 Years</strong>
              <span>Natural Filtration</span>
            </div>
            <div className="geology-spec">
              <strong>4.0 °C</strong>
              <span>Springhead Temp</span>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <a href="/our-source.html" className="btn btn-outline btn-sm">
              Explore Glacial Hydrogeology &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
