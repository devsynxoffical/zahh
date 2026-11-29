import React from 'react';
import { MineralDiagram } from '../components/MineralDiagram';
import { minerals, waterMetrics } from '../data/minerals';

interface Props {
  onNavigate?: (path: string) => void;
}

export const MineralCompositionPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Mineral Composition</span>
          </nav>
          <div className="subpage-hero-kicker">Chemical Equilibrium</div>
          <h1 className="page-hero-title">Natural Ionic Balance.</h1>
          <p className="page-hero-desc">
            Zero chemical additives. A naturally harmonized electrolyte matrix delivering 210 mg/L total dissolved solids and a cellular pH of 7.8.
          </p>
        </div>
      </section>

      {/* Embedded Aquaterias-style diagram */}
      <MineralDiagram />

      {/* Detailed Mineral Table Section */}
      <section className="editorial-block">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Laboratory Water Assay</span>
            <h2 className="section-title">Certified Elemental Profile</h2>
            <p className="section-subtitle">
              Analyzed and verified by certified hydrological testing laboratories adhering to ISO &amp; PSQCA natural mineral water standards.
            </p>
          </div>

          <div className="mineral-table-wrapper">
            <table className="luxury-table">
              <thead>
                <tr>
                  <th>Constituent</th>
                  <th>Chemical Ion</th>
                  <th>Concentration</th>
                  <th>Daily Bio-Value Role</th>
                </tr>
              </thead>
              <tbody>
                {minerals.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>
                      <span className="ion-symbol-pill">{item.ion}</span>
                    </td>
                    <td>
                      <span className="conc-val">{item.concentration}</span>
                    </td>
                    <td className="desc-cell">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="metrics-cards-strip">
            <div className="metric-box">
              <span className="metric-box-val">{waterMetrics.ph}</span>
              <span className="metric-box-title">Equilibrium pH</span>
              <p className="metric-box-desc">Naturally alkaline, neutralizing systemic metabolic acidity.</p>
            </div>
            <div className="metric-box">
              <span className="metric-box-val">{waterMetrics.tds}</span>
              <span className="metric-box-title">Total Dissolved Solids</span>
              <p className="metric-box-desc">Light to medium mineralization for velvet palate feel.</p>
            </div>
            <div className="metric-box">
              <span className="metric-box-val">{waterMetrics.nitrates}</span>
              <span className="metric-box-title">Nitrates (NO₃⁻)</span>
              <p className="metric-box-desc">Practically undetectable; confirms deep subterranean isolation.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
