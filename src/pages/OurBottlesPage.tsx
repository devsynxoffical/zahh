import React from 'react';
import { BottleStudio3D } from '../components/BottleStudio3D';
import { HandShowcase } from '../components/HandShowcase';
import { MultipackStudio } from '../components/MultipackStudio';

interface Props {
  onNavigate?: (path: string) => void;
}

export const OurBottlesPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Our Bottles</span>
          </nav>
          <div className="subpage-hero-kicker">Industrial Vessel Design</div>
          <h1 className="page-hero-title">Flint Glass Architecture.</h1>
          <p className="page-hero-desc">
            Sculpted from 100% recyclable, ultra-pure flint glass. Designed to preserve mineral chemistry and thermal coldness indefinitely.
          </p>
        </div>
      </section>

      {/* 3D Bottle Studio */}
      <BottleStudio3D />

      {/* Hand Ergonomic Showcase */}
      <HandShowcase />

      {/* Bottle Anatomy Editorial */}
      <section className="editorial-block">
        <div className="container editorial-grid">
          <div className="editorial-media-card">
            <img 
              src="/images/lineup_500_1500_nobg.webp" 
              alt="ZAHH 500ml and 1500ml Glass Lineup" 
              className="editorial-img" 
              style={{ objectFit: 'contain', background: 'radial-gradient(circle at center, rgba(14, 165, 233, 0.08) 0%, transparent 70%)' }}
            />
          </div>
          <div className="editorial-text">
            <span className="editorial-tag">Vessel Anatomy</span>
            <h2 className="editorial-title">Engineered for Human Ergonomics</h2>
            <p className="editorial-desc">
              Every curve of our glass silhouette is calculated for weight distribution, tactile palm grip, and non-drip sommelier pouring.
            </p>

            <div className="source-stats-list">
              <div className="source-stat-row">
                <strong>Heavy Flint Base</strong>
                <p>Provides a solid 22mm crystal-clear base that prevents tipping on yacht decks and dining tables.</p>
              </div>
              <div className="source-stat-row">
                <strong>Laser-Etched Shoulder</strong>
                <p>Every bottle carries a subtle laser-etched batch code and authentic spring origin coordinates.</p>
              </div>
              <div className="source-stat-row">
                <strong>Food-Grade Brushed Aluminum Cap</strong>
                <p>A precision-threaded cap with an inert Santoprene liner guarantees an airtight hermetic seal.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multipack Studio */}
      <MultipackStudio />
    </main>
  );
};
