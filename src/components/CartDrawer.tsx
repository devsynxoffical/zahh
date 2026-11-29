import React from 'react';
import { useCart } from '../context/CartContext';

interface Props {
  onNavigate?: (path: string) => void;
}

export const CartDrawer: React.FC<Props> = ({ onNavigate }) => {
  const { cart, isCartOpen, setIsCartOpen, updateQty, totalAmount } = useCart();

  return (
    <aside>
      <div
        className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`}
        onClick={() => setIsCartOpen(false)}
      ></div>

      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`} aria-label="Quote Request Drawer">
        <div className="cart-header">
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--blue-dark)' }}>
            Your Quote Request
          </div>
          <button
            className="cart-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="cart-items-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>💧</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--blue-dark)', fontWeight: 600 }}>Your Quote Request is Empty</p>
              <p style={{ fontSize: '0.86rem', marginTop: '6px' }}>Select bottles or cases to request an official quote.</p>
              {onNavigate && (
                <button
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: '16px' }}
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigate('/our-water');
                  }}
                >
                  Browse Collection
                </button>
              )}
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price" style={{ color: 'var(--blue-royal)', fontWeight: 600 }}>Price on Request</div>
                </div>
                <div className="cart-item-qty">
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, -1)}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div
            style={{
              background: '#eaf3fe',
              borderRadius: 'var(--radius-sm)',
              padding: '10px',
              marginBottom: '14px',
              fontSize: '0.82rem',
              color: 'var(--blue-royal)',
              textAlign: 'center',
              fontWeight: 600
            }}
          >
            📋 Official Quote &amp; Delivery by MS Agro Food / ZAHH Beverages
          </div>
          <div className="cart-total-line">
            <span>Requested Items</span>
            <span>{cart.reduce((sum, item) => sum + item.qty, 0)} Units</span>
          </div>
          <button
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '8px' }}
            onClick={() => {
              if (cart.length === 0) {
                alert('Your quote request is currently empty.');
                return;
              }
              const summary = cart.map(i => `• ${i.title} (Qty: ${i.qty})`).join('\n');
              const text = `Hello ZAHH Beverages (MS Agro Food),\n\nI would like to request an official price quote for:\n${summary}\n\nPlease share price and delivery details.`;
              window.open(`https://wa.me/923711353951?text=${encodeURIComponent(text)}`, '_blank');
            }}
          >
            Request Quote on WhatsApp
          </button>
          <a
            href="tel:+923711353951"
            className="btn btn-outline btn-sm"
            style={{ width: '100%', textAlign: 'center', display: 'block' }}
          >
            Call: 0371 1353951 / 0313 5655252
          </a>
        </div>
      </div>
    </aside>
  );
};
