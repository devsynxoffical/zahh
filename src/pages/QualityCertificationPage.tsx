import React from 'react';
import { FactoryGallery } from '../components/FactoryGallery';
import { BatchVerifier } from '../components/BatchVerifier';

interface Props {
  onNavigate?: (path: string) => void;
}

export const QualityCertificationPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Quality & Certification</span>
          </nav>
          <div className="subpage-hero-kicker">Certified Precision Standards</div>
          <h1 className="page-hero-title">Zero Compromise Purity.</h1>
          <p className="page-hero-desc">
            Certified under ISO 22000, HACCP, and Pakistan Standards and Quality Control Authority (PSQCA). Every batch is subjected to 84 rigorous analytical tests.
          </p>
        </div>
      </section>

      {/* ISO & Standards strip */}
      <section className="editorial-block" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="cert-badges-grid">
            <div className="cert-badge-item">
              <div className="badge-icon">🛡️</div>
              <h4>ISO 22000:2018</h4>
              <p>Food safety management system certified across all bottling operations.</p>
            </div>
            <div className="cert-badge-item">
              <div className="badge-icon">🔬</div>
              <h4>HACCP Accredited</h4>
              <p>Continuous automated sensor monitoring at 14 critical control points.</p>
            </div>
            <div className="cert-badge-item">
              <div className="badge-icon">🇵🇰</div>
              <h4>PSQCA Certified</h4>
              <p>Officially certified Natural Mineral Water complying with strict national purity standards.</p>
            </div>
            <div className="cert-badge-item">
              <div className="badge-icon">💎</div>
              <h4>Laboratory Tested Daily</h4>
              <p>Independent multi-element ICP-MS spectrometry verifying absolute purity &amp; mineral stability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cleanroom Factory Tour */}
      <FactoryGallery />

      {/* Live Batch Verifier */}
      <BatchVerifier />
    </main>
  );
};
