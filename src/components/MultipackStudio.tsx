import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const packCatalog: Record<string, Record<string, {
  title: string;
  badge: string;
  desc: string;
  img: string;
  price: number;
  unitPrice: string;
  liters: string;
  weight: string;
  dims: string;
  pallet: string;
}>> = {
  '500': {
    '1': {
      title: 'ZAHH 500ml Active Ozonized Bottle',
      badge: 'Single Pocket Edition',
      desc: 'Ergonomically contoured lightweight flint glass designed for active transit, trail running, and luxury gym bags.',
      img: '/images/bottle_500_floating_nobg.webp',
      price: 50,
      unitPrice: 'Request for Quote',
      liters: '0.5 L Total Volume',
      weight: '0.78 kg',
      dims: '66 x 224 mm',
      pallet: '1,440 btls / pallet'
    },
    '6': {
      title: 'ZAHH 500ml 6-Pack Ozonized Crate',
      badge: 'Active Commuter Pack',
      desc: 'Compact 6-pack cluster wrap with reinforced organic fiber carry handle. Perfect weekly hydration reserve for urban mobility.',
      img: '/images/pack6_500_nobg.webp',
      price: 300,
      unitPrice: 'Request for Quote',
      liters: '3.0 L Total Volume',
      weight: '4.7 kg Case Mass',
      dims: '20 x 14 x 23 cm',
      pallet: '180 Crates / pallet'
    },
    '8': {
      title: 'ZAHH 500ml 8-Pack Executive Case',
      badge: 'Executive Boardroom Edition',
      desc: 'Eight individual 500ml vessels in dual-column rigid packaging, designed for private aviation, yachts, and executive conference suites.',
      img: '/images/pack8_500_nobg.webp',
      price: 400,
      unitPrice: 'Request for Quote',
      liters: '4.0 L Total Volume',
      weight: '6.2 kg Case Mass',
      dims: '27 x 14 x 23 cm',
      pallet: '135 Cases / pallet'
    },
    '10': {
      title: 'ZAHH 500ml 10-Pack Club Reserve',
      badge: 'Best Value Case',
      desc: 'Full ten-bottle case offering the highest value per milliliter. Ideal for wellness sanctuaries, boutique fitness studios, and luxury residences.',
      img: '/images/pack10_500_nobg.webp',
      price: 500,
      unitPrice: 'Request for Quote',
      liters: '5.0 L Total Volume',
      weight: '7.8 kg Case Mass',
      dims: '34 x 14 x 23 cm',
      pallet: '110 Cases / pallet'
    }
  },
  '1500': {
    '1': {
      title: 'ZAHH 1500ml Grand Magnum Bottle',
      badge: 'Grand Banquet Single',
      desc: 'The commanding flagship table presence. Generous 1.5-liter magnum silhouette engineered to anchor Michelin dining service.',
      img: '/images/bottle_1500_floating_nobg.webp',
      price: 70,
      unitPrice: 'Request for Quote',
      liters: '1.5 L Total Volume',
      weight: '2.31 kg Single Mass',
      dims: '98 x 342 mm',
      pallet: '640 btls / pallet'
    },
    '6': {
      title: 'ZAHH 1500ml 6-Pack Magnum Crate',
      badge: 'Sommelier Choice • Case of 6',
      desc: 'Classic six-magnum European cellar crate. Precision cardboard dividers protect heavy flint bases during transit.',
      img: '/images/pack6_1500_nobg.webp',
      price: 420,
      unitPrice: 'Request for Quote',
      liters: '9.0 L Total Volume',
      weight: '13.9 kg Case Mass',
      dims: '30 x 20 x 35 cm',
      pallet: '72 Crates / pallet'
    },
    '8': {
      title: 'ZAHH 1500ml 8-Pack Reserve Case',
      badge: 'Hospitality Master Case',
      desc: 'Eight 1.5L magnums packaged for high-turnover luxury hospitality, fine banqueting, and estate cellars.',
      img: '/images/pack8_1500_nobg.webp',
      price: 560,
      unitPrice: 'Request for Quote',
      liters: '12.0 L Total Volume',
      weight: '18.5 kg Case Mass',
      dims: '40 x 20 x 35 cm',
      pallet: '54 Cases / pallet'
    },
    '10': {
      title: 'ZAHH 1500ml 10-Pack Estate Cellar Allocation',
      badge: 'Estate Reserve Allocation',
      desc: 'The ultimate 15-liter private cellar allocation. Ten grand magnums delivered with climate-controlled white-glove courier.',
      img: '/images/pack10_1500_nobg.webp',
      price: 700,
      unitPrice: 'Request for Quote',
      liters: '15.0 L Total Volume',
      weight: '23.1 kg Case Mass',
      dims: '50 x 20 x 35 cm',
      pallet: '42 Cases / pallet'
    }
  }
};

export const MultipackStudio: React.FC = () => {
  const [size, setSize] = useState<'500' | '1500'>('500');
  const [pack, setPack] = useState<'1' | '6' | '8' | '10'>('6');
  const { addToCart } = useCart();

  const current = packCatalog[size][pack];

  const handleOrder = () => {
    addToCart({
      id: `pack-${size}-${pack}`,
      title: current.title,
      price: current.price,
      img: current.img
    });
  };

  return (
    <section className="pack-studio-section" id="products">
      <div id="multipacks" style={{ position: 'relative', top: '-80px' }}></div>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Packs &amp; Case Formats</span>
          <h2 className="section-title">Configure Your Reserve Case</h2>
          <p className="section-desc">
            Select between our lightweight 500ml Active Pocket and commanding 1500ml Grand Magnum formats. Choose 6, 8, or 10-bottle cases with exclusive multi-pack allocations.
          </p>
        </div>

        <div className="pack-studio-card">
          {/* Selector Control Bar */}
          <div className="pack-selector-row">
            <div className="bottle-size-toggle">
              <button
                className={`bottle-size-btn ${size === '500' ? 'active' : ''}`}
                onClick={() => setSize('500')}
              >
                500ml Active Pocket
              </button>
              <button
                className={`bottle-size-btn ${size === '1500' ? 'active' : ''}`}
                onClick={() => setSize('1500')}
              >
                1500ml Grand Magnum
              </button>
            </div>

            <div className="pack-count-pills">
              {(['1', '6', '8', '10'] as const).map(p => (
                <button
                  key={p}
                  className={`pack-count-btn ${pack === p ? 'active' : ''}`}
                  onClick={() => setPack(p)}
                >
                  {p === '1' ? 'Single Vessel' : `${p}-Pack Case`}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Pack Display Grid */}
          <div className="pack-display-grid">
            <div className="pack-visual-stage">
              <span className="pack-badge-pill">{current.badge}</span>
              <img
                src={current.img}
                alt={current.title}
                className="pack-visual-img"
              />
            </div>

            <div className="pack-details-content">
              <h3 className="pack-title">{current.title}</h3>
              <p className="pack-desc">{current.desc}</p>

              <div className="pack-pricing-card">
                <div>
                  <div className="pack-price-large" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--blue-dark)' }}>Price on Request</div>
                  <div className="pack-unit-price" style={{ color: 'var(--blue-royal)', fontWeight: 600 }}>Request for Quote</div>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={handleOrder}
                >
                  Request for Quote
                </button>
              </div>

              <div className="pack-specs-table">
                <div className="pack-spec-cell">
                  <span>Total Volume</span>
                  <strong>{current.liters}</strong>
                </div>
                <div className="pack-spec-cell">
                  <span>Gross Weight</span>
                  <strong>{current.weight}</strong>
                </div>
                <div className="pack-spec-cell">
                  <span>Case Dimensions</span>
                  <strong>{current.dims}</strong>
                </div>
                <div className="pack-spec-cell">
                  <span>Pallet Yield</span>
                  <strong>{current.pallet}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
