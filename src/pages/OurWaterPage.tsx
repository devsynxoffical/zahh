import React from 'react';
import { ProductsGrid } from '../components/ProductsGrid';
import { MultipackStudio } from '../components/MultipackStudio';
import { HydrationCalculator } from '../components/HydrationCalculator';

interface Props {
  onNavigate?: (path: string) => void;
}

export const OurWaterPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Our Water</span>
          </nav>
          <div className="subpage-hero-kicker">Still & Sparkling Editions</div>
          <h1 className="page-hero-title">Purity In Every Pour.</h1>
          <p className="page-hero-desc">
            Whether enjoyed in our smooth Still Natural Mineral edition or fine-beaded Gentle Sparkling, ZAHH elevates daily cellular hydration and gastronomic dining.
          </p>
        </div>
      </section>

      {/* Two editions comparison */}
      <section className="editorial-block">
        <div className="container">
          <div className="water-editions-grid">
            <div className="edition-card">
              <div className="edition-img-wrap">
                <img src="/images/61_hero_duo_slate.webp" alt="ZAHH Still Water" className="edition-img" />
              </div>
              <div className="edition-content">
                <span className="edition-badge">Still Natural Mineral</span>
                <h3>Silky, Light & Perfectly Balanced</h3>
                <p>
                  Uncarbonated, bottled directly at 4°C from the pristine artesian vault. Delivers a soft, velvet mouthfeel that pairs harmoniously with delicate wines and light fare.
                </p>
                <div className="edition-specs">
                  <span>TDS: 210 mg/L</span>
                  <span>pH: 7.8</span>
                  <span>Temp: 8-10°C</span>
                </div>
              </div>
            </div>

            <div className="edition-card">
              <div className="edition-img-wrap">
                <img src="/images/41_flatlay.webp" alt="ZAHH Sparkling Water" className="edition-img" />
              </div>
              <div className="edition-content">
                <span className="edition-badge">Gentle Sparkling</span>
                <h3>Micro-Effervescence & Crisp Palate</h3>
                <p>
                  Infused with delicate, fine pinpoint bubbles that cleanse the palate without overwhelming acidity. Designed specifically for haute cuisine tasting flights.
                </p>
                <div className="edition-specs">
                  <span>Carbonation: 4.5 g/L</span>
                  <span>pH: 5.6</span>
                  <span>Temp: 6-8°C</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multipack Configurator */}
      <MultipackStudio />

      {/* Complete Product Grid */}
      <ProductsGrid />

      {/* Hydration Calculator */}
      <HydrationCalculator />
    </main>
  );
};
