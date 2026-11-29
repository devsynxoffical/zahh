import React, { useState } from 'react';
import { DeliveryBooking } from '../components/DeliveryBooking';

interface Props {
  onNavigate?: (path: string) => void;
}

export const ContactDistributionPage: React.FC<Props> = ({ onNavigate }) => {
  const [partnerType, setPartnerType] = useState('sommelier');
  const [sent, setSent] = useState(false);

  const handlePartnerInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <main className="subpage-main">
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>Home</a>
            <span>•</span>
            <span className="current">Contact / Distribution</span>
          </nav>
          <div className="subpage-hero-kicker">Direct Client &amp; Distribution Desk</div>
          <h1 className="page-hero-title">Allocation &amp; Contact.</h1>
          <p className="page-hero-desc">
            Partnering with luxury hospitality groups, fine dining establishments, executive corporate suites, and private clients across Pakistan.
          </p>
        </div>
      </section>

      {/* Direct Contact Cards Grid */}
      <section className="editorial-block" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Direct Inquiries</span>
            <h2 className="section-title">Headquarters &amp; Direct Contacts</h2>
          </div>

          <div className="hubs-grid" style={{ marginBottom: '40px' }}>
            <div className="hub-card" style={{ borderTop: '3px solid var(--blue-royal)' }}>
              <h4>📍 Springs &amp; Plant Location</h4>
              <p style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '1rem' }}>Chakwal, Punjab, Pakistan</p>
              <span>Natural Spring Catchment &amp; Modern Bottling Facility</span>
            </div>

            <div className="hub-card" style={{ borderTop: '3px solid #25D366' }}>
              <h4>💬 Main WhatsApp &amp; Inquiries</h4>
              <p style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '1.1rem' }}>
                <a href="https://wa.me/923711353951" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                  0371 1353951
                </a>
              </p>
              <span>24/7 WhatsApp concierge &amp; priority bookings</span>
            </div>

            <div className="hub-card" style={{ borderTop: '3px solid #0ea5e9' }}>
              <h4>👤 Syed Haider Ali</h4>
              <p style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '1.1rem' }}>
                <a href="tel:+923135655252" style={{ color: 'inherit' }}>
                  0313 5655252
                </a>
              </p>
              <span>Operations, Allocations &amp; Commercial Partnerships</span>
            </div>

            <div className="hub-card" style={{ borderTop: '3px solid #6366f1' }}>
              <h4>✉️ Corporate Email</h4>
              <p style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '1rem' }}>
                <a href="mailto:info@zahhbeverages.com" style={{ color: 'inherit' }}>
                  info@zahhbeverages.com
                </a>
              </p>
              <span>Commercial quotations &amp; inquiries desk</span>
            </div>

            <div className="hub-card" style={{ borderTop: '3px solid #e1306c' }}>
              <h4>📸 Official Social Channels</h4>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.instagram.com/zahh_beverages/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#ffffff',
                    background: 'linear-gradient(135deg, #e1306c 0%, #833ab4 100%)',
                    padding: '5px 12px',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    textDecoration: 'none'
                  }}
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/p/ZAHH-Beverages-61587931507114/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#ffffff',
                    background: '#1877f2',
                    padding: '5px 12px',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    textDecoration: 'none'
                  }}
                >
                  Facebook
                </a>
              </div>
              <span style={{ display: 'block', marginTop: '6px' }}>Follow updates, media releases &amp; tastings</span>
            </div>
          </div>

          {/* Regional Logistics Strip */}
          <div className="section-header text-center" style={{ marginTop: '20px' }}>
            <span className="section-tag">Logistics Network</span>
            <h2 className="section-title">Regional Dispatch Centres</h2>
          </div>

          <div className="hubs-grid">
            <div className="hub-card">
              <h4>🇵🇰 Chakwal Central Hub</h4>
              <p>Chakwal Springs &amp; Extraction Plant</p>
              <span>Primary source dispatch &amp; quality control</span>
            </div>
            <div className="hub-card">
              <h4>🇵🇰 Islamabad / Rawalpindi</h4>
              <p>Twin Cities Logistics Hub</p>
              <span>Same-day priority delivery for residences &amp; embassies</span>
            </div>
            <div className="hub-card">
              <h4>🇵🇰 Lahore Regional Depot</h4>
              <p>Central Punjab Distribution Cell</p>
              <span>Hospitality, corporate, and private cellar supply</span>
            </div>
            <div className="hub-card">
              <h4>🇵🇰 Nationwide Express</h4>
              <p>Karachi, Peshawar, Multan &amp; Across Pakistan</p>
              <span>Direct secure temperature-regulated transit</span>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Delivery Booking Form */}
      <DeliveryBooking />

      {/* Institutional / Wholesale Inquiry Form */}
      <section className="editorial-block" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="wholesale-inquiry-card">
            <div className="section-header text-center">
              <span className="section-tag">B2B Partnerships</span>
              <h2 className="section-title">Hospitality & Commercial Inquiries</h2>
              <p className="section-subtitle">
                Request custom container allocations, sommelier tastings, or bespoke private-label packaging.
              </p>
            </div>

            {sent ? (
              <div className="booking-success-card text-center" style={{ maxWidth: 600, margin: '0 auto' }}>
                <div className="check-icon">✓</div>
                <h4>Partnership Inquiry Received</h4>
                <p>Our Global Commercial Director will respond within 4 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handlePartnerInquiry} className="partner-inquiry-form">
                <div className="partner-type-selector">
                  <button
                    type="button"
                    className={`partner-btn ${partnerType === 'sommelier' ? 'active' : ''}`}
                    onClick={() => setPartnerType('sommelier')}
                  >
                    Sommelier / Fine Dining
                  </button>
                  <button
                    type="button"
                    className={`partner-btn ${partnerType === 'hotel' ? 'active' : ''}`}
                    onClick={() => setPartnerType('hotel')}
                  >
                    Luxury Hotel Group
                  </button>
                  <button
                    type="button"
                    className={`partner-btn ${partnerType === 'aviation' ? 'active' : ''}`}
                    onClick={() => setPartnerType('aviation')}
                  >
                    Private Aviation / Yachting
                  </button>
                  <button
                    type="button"
                    className={`partner-btn ${partnerType === 'distributor' ? 'active' : ''}`}
                    onClick={() => setPartnerType('distributor')}
                  >
                    Regional Distributor
                  </button>
                </div>

                <div className="form-row-2col">
                  <input type="text" required placeholder="Full Name / Sommelier Title" className="form-input" />
                  <input type="email" required placeholder="Corporate Email Address" className="form-input" />
                </div>

                <div className="form-row-2col">
                  <input type="text" required placeholder="Establishment / Vessel Name" className="form-input" />
                  <input type="tel" required placeholder="Direct Phone / WhatsApp" className="form-input" />
                </div>

                <div className="form-row">
                  <textarea rows={4} placeholder="Estimated monthly volume or specific allocation requirements..." className="form-input" style={{ resize: 'vertical' }}></textarea>
                </div>

                <button type="submit" className="submit-reservation-btn" style={{ maxWidth: 360, margin: '0 auto' }}>
                  Submit Commercial Inquiry →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
