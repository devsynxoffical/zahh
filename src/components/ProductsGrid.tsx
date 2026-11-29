import React, { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

export const ProductsGrid: React.FC = () => {
  const [filter, setFilter] = useState<'all' | '500' | '1500' | 'multipack'>('all');
  const { addToCart } = useCart();

  const filteredProducts = products.filter((p) => {
    if (filter === 'all') return true;
    if (filter === '500') return p.size === '500';
    if (filter === '1500') return p.size === '1500';
    if (filter === 'multipack') return p.category === 'multipack';
    return true;
  });

  return (
    <section className="products-section" id="products">
      <div className="section-header text-center">
        <div className="section-kicker">Ozonized Bottling Portfolio</div>
        <h2 className="section-title">The Complete Collection</h2>
        <p className="section-subtitle">
          Engineered for fine dining, executive boardrooms, wellness sanctuaries, and private residences. Choose single flint vessels or precision multipacks.
        </p>

        {/* Filter Pills */}
        <div className="collection-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Formats ({products.length})
          </button>
          <button
            className={`filter-btn ${filter === '500' ? 'active' : ''}`}
            onClick={() => setFilter('500')}
          >
            500ml Active Pocket
          </button>
          <button
            className={`filter-btn ${filter === '1500' ? 'active' : ''}`}
            onClick={() => setFilter('1500')}
          >
            1500ml Grand Magnum
          </button>
          <button
            className={`filter-btn ${filter === 'multipack' ? 'active' : ''}`}
            onClick={() => setFilter('multipack')}
          >
            Multipack Crates (6, 8, 10)
          </button>
        </div>
      </div>

      <div className="products-grid-container">
        {filteredProducts.map((product: Product) => (
          <div key={product.id} className="product-card-luxury">
            {product.badge && (
              <span className="product-card-badge">{product.badge}</span>
            )}
            
            <div className="product-card-visual">
              <img
                src={product.image}
                alt={product.title}
                className="product-card-img"
                loading="lazy"
              />
              <div className="product-ambient-glow"></div>
            </div>

            <div className="product-card-content">
              <div className="product-card-size-pill">
                {product.size}ml {product.packCount > 1 ? `• ${product.packCount}-Pack` : 'Single Vessel'}
              </div>
              <h3 className="product-card-name">{product.title}</h3>
              <p className="product-card-sub">{product.subtitle}</p>

              <div className="product-card-specs">
                <span className="spec-item">{product.liters}</span>
                {product.weight && <span className="spec-item">{product.weight}</span>}
              </div>

              <div className="product-card-pricing">
                <div className="price-stack">
                  <span className="current-price" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--blue-dark)' }}>Price on Request</span>
                  <span className="unit-price" style={{ color: 'var(--blue-royal)', fontWeight: 600 }}>Request for Quote</span>
                </div>
                <button
                  className="card-add-cart-btn"
                  onClick={() => addToCart(product, 1)}
                  title="Request Quote"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  <span>Request Quote</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
