import React, { useState } from 'react';

export const FloatingContactButtons: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mainPhone = '03711353951';
  const mainPhoneFormatted = '0371 1353951';
  const haiderPhone = '03135655252';
  const haiderPhoneFormatted = '0313 5655252';
  const email = 'info@zahhbeverages.com';
  const facebookUrl = 'https://www.facebook.com/p/ZAHH-Beverages-61587931507114/';
  const instagramUrl = 'https://www.instagram.com/zahh_beverages/';
  const whatsappUrl = `https://wa.me/923711353951?text=${encodeURIComponent('Hello ZAHH Beverages, I would like to inquire about orders and distribution.')}`;

  return (
    <div className="floating-contact-wrapper" aria-label="Quick Contact Options">
      {/* Quick Contact Popup / Concierge Card */}
      {isExpanded && (
        <div className="floating-concierge-card animate-slide-up">
          <div className="floating-card-header">
            <div className="floating-header-brand">
              <span className="live-pulse"></span>
              <strong>ZAHH Beverages Concierge</strong>
            </div>
            <button
              className="floating-close-btn"
              onClick={() => setIsExpanded(false)}
              aria-label="Close Contact Panel"
            >
              &times;
            </button>
          </div>

          <div className="floating-card-body">
            <div className="floating-info-item">
              <span className="floating-info-icon">📍</span>
              <div>
                <div className="floating-info-label">Plant &amp; Springs Location</div>
                <div className="floating-info-val">Chakwal, Punjab, Pakistan</div>
              </div>
            </div>

            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="floating-contact-link whatsapp">
              <span className="floating-link-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.539 1.772.814 2.791.814 3.179 0 5.766-2.587 5.767-5.766.001-3.18-2.585-5.766-5.767-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.385-.45-4.819-1.239l-4.781 1.252 1.272-4.646c-.886-1.499-1.393-3.242-1.393-5.107 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                </svg>
              </span>
              <div>
                <div className="floating-link-title">Main WhatsApp &amp; Inquiries</div>
                <div className="floating-link-sub">{mainPhoneFormatted}</div>
              </div>
            </a>

            <a href={`tel:+923135655252`} className="floating-contact-link person">
              <span className="floating-link-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <div>
                <div className="floating-link-title">Syed Haider Ali</div>
                <div className="floating-link-sub">{haiderPhoneFormatted}</div>
              </div>
            </a>

            <a href={`mailto:${email}`} className="floating-contact-link email">
              <span className="floating-link-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <div>
                <div className="floating-link-title">Official Email</div>
                <div className="floating-link-sub">{email}</div>
              </div>
            </a>

            {/* Social Links Row */}
            <div className="floating-socials-row">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="floating-social-pill instagram" title="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <span>Instagram</span>
              </a>

              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="floating-social-pill facebook" title="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Buttons Stack */}
      <div className="floating-actions-stack">
        {/* Expand / Quick Details Toggle */}
        <button
          className={`floating-btn floating-info-toggle ${isExpanded ? 'active' : ''}`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="Toggle Concierge Quick Contact"
          title="Direct Contact & Location"
        >
          <span className="floating-badge-dot"></span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span className="floating-tooltip">Direct Contact Info</span>
        </button>

        {/* Email Floating Button */}
        <a
          href={`mailto:${email}?subject=ZAHH%20Water%20Inquiry`}
          className="floating-btn floating-email-btn"
          aria-label="Send an Email to ZAHH"
          title="Send Email"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span className="floating-tooltip">Email: {email}</span>
        </a>

        {/* WhatsApp Floating Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn floating-whatsapp-btn"
          aria-label="Chat on WhatsApp with ZAHH"
          title="WhatsApp Us"
        >
          <span className="whatsapp-pulse-ring"></span>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.539 1.772.814 2.791.814 3.179 0 5.766-2.587 5.767-5.766.001-3.18-2.585-5.766-5.767-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.385-.45-4.819-1.239l-4.781 1.252 1.272-4.646c-.886-1.499-1.393-3.242-1.393-5.107 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
          </svg>
          <span className="floating-tooltip">WhatsApp: {mainPhoneFormatted}</span>
        </a>
      </div>
    </div>
  );
};
