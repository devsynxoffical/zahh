import React, { useState } from 'react';
import { factoryStages } from '../data/videos';

export const FactoryGallery: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState('exterior');

  const activeStage = factoryStages.find(s => s.id === activeStageId) || factoryStages[0];

  return (
    <section className="factory-gallery-section" id="facility">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Ozonized Infrastructure</span>
          <h2 className="section-title">The Glacial Cleanroom Sanctuary</h2>
          <p className="section-desc">
            Take a virtual inspection of our certified pharmaceutical bottling facility at the 2,400-meter springhead. Operated with 100% clean hydroelectricity and zero human touch.
          </p>
        </div>

        {/* Stage Selector Pills */}
        <div className="factory-nav-tabs">
          {factoryStages.map((stage, idx) => (
            <button
              key={stage.id}
              className={`factory-tab-pill ${activeStageId === stage.id ? 'active' : ''}`}
              onClick={() => setActiveStageId(stage.id)}
            >
              {idx + 1}. {stage.title}
            </button>
          ))}
        </div>

        {/* Showcase Card */}
        <div className="factory-showcase-box">
          <div className="factory-showcase-grid">
            <div className="factory-showcase-img-wrap">
              <img
                src={activeStage.image}
                alt={activeStage.title}
                className="factory-showcase-img"
              />
            </div>

            <div className="factory-showcase-details">
              <span className="factory-badge-phase">{activeStage.subtitle}</span>
              <h3 className="factory-phase-title">{activeStage.title}</h3>
              <p className="factory-phase-desc">{activeStage.description}</p>

              <div className="factory-specs-grid">
                {activeStage.specs.map((spec, i) => (
                  <div key={i}>
                    <div style={{ fontWeight: 700, color: 'var(--blue-dark)', fontSize: '1.1rem' }}>
                      {spec.val}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {spec.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
