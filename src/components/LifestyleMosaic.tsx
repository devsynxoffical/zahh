import React from 'react';

interface Moment {
  id: string;
  tag: string;
  title: string;
  desc: string;
  image: string;
  meta: string;
  imgClass: string;
}

const moments: Moment[] = [
  {
    id: 'endurance',
    tag: 'Active Performance',
    title: 'Cellular Hydration for Peak Athletes',
    desc: 'With 15 mg/L Bio-available Magnesium and natural 210 mg/L electrolyte density, ZAHH accelerates glycogen replenishment without artificial sodium spiking.',
    image: '/images/39_lifestyle_runner_500ml.webp',
    meta: '500ml Ergonomic Pocket Format',
    imgClass: 'mosaic-img-runner'
  },
  {
    id: 'culinary',
    tag: 'Haute Gastronomy',
    title: 'The Neutral Palate for Michelin Cellars',
    desc: 'At a gentle pH of 7.8 and delicate natural effervescence when served at 10°C, ZAHH clears tannins and fat molecules between complex wine flights and tasting courses.',
    image: '/images/41_flatlay.webp',
    meta: '1500ml Grand Magnum Pairing',
    imgClass: 'mosaic-img-flatlay'
  },
  {
    id: 'source-geology',
    tag: 'Subterranean Journey',
    title: '400-Meter Glacial Bedrock Filtration',
    desc: 'Rain and snow melt permeate deep tectonic slate fissures over a 15-year subterranean cycle before rising under natural hydrostatic artesian pressure.',
    image: '/images/40_source_cross_section.webp',
    meta: 'Grand Combin Aquifer Fissure',
    imgClass: 'mosaic-img-geology'
  },
  {
    id: 'sommelier',
    tag: 'Haute Table Service',
    title: 'Architectural Presence on Natural Slate',
    desc: 'Commanding 1500ml and 500ml European flint silhouettes anchor Michelin dining services, pairing harmoniously with chilled crystal stemware and bespoke tasting menus.',
    image: '/images/61_hero_duo_slate.webp',
    meta: 'Grand Magnum & Active Pocket Duo',
    imgClass: 'mosaic-img-slate'
  }
];

export const LifestyleMosaic: React.FC = () => {
  return (
    <section className="lifestyle-mosaic-section" id="lifestyle">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Rituals &amp; Environments</span>
          <h2 className="section-title">Engineered for Moments of Clarity</h2>
          <p className="section-desc">
            From high-altitude trail endurance to three-star Michelin dining tables, ZAHH defines conscious luxury hydration with unparalleled purity.
          </p>
        </div>

        <div className="mosaic-grid">
          {moments.map((m) => (
            <div key={m.id} className="mosaic-card">
              <div className="mosaic-image-wrap">
                <img
                  src={m.image}
                  alt={m.title}
                  className={`mosaic-img ${m.imgClass}`}
                  loading="lazy"
                />
                <div className="mosaic-overlay"></div>
                <span className="mosaic-tag">{m.tag}</span>
              </div>
              <div className="mosaic-details">
                <div className="mosaic-meta">{m.meta}</div>
                <h3 className="mosaic-heading">{m.title}</h3>
                <p className="mosaic-desc">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
