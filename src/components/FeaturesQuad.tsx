import React from 'react';

export const FeaturesQuad: React.FC = () => {
  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 18h8"></path>
          <path d="M3 22h18"></path>
          <path d="M14 22a7 7 0 1 0-4-12.7V4h2a1 1 0 0 0 0-2H8a1 1 0 0 0 0 2h2v5.3A7 7 0 0 0 10 22"></path>
          <circle cx="12" cy="15" r="1"></circle>
        </svg>
      ),
      title: 'Full Laboratory Control',
      desc: 'Mass spectrometers assay 78 distinct chemical & physical parameters every 15 minutes.'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
          <path d="M12 12a3 3 0 0 0 3-3"></path>
        </svg>
      ),
      title: 'Healthy Composition',
      desc: 'Naturally balanced Calcium & Magnesium ratios with zero synthetic artificial re-mineralization.'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      ),
      title: 'Triple Ozone Filtration',
      desc: 'Medical nascent O3 sanitizes instantly without chemical chlorine or bromate byproducts.'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <polyline points="9 12 11 14 15 10"></polyline>
        </svg>
      ),
      title: 'Quality Certifications',
      desc: 'Independently certified under ISO 22000, HACCP, and national PSQCA Bottled Water Standards.'
    }
  ];

  return (
    <section className="features-quad-section">
      <div className="container features-quad-grid">
        {features.map((f, i) => (
          <div key={i} className="feature-quad-card">
            <div className="feature-quad-icon">{f.icon}</div>
            <h4 className="feature-quad-title">{f.title}</h4>
            <p className="feature-quad-desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
