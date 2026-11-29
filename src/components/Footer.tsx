import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo">
            <div className="logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
              </svg>
            </div>
            <span className="logo-text" style={{ color: '#ffffff' }}>ZAHH</span>
          </div>
          <div style={{ marginTop: '4px', fontSize: '0.88rem', color: '#60a5fa', fontWeight: 600 }}>
            Project by MS Agro Food
          </div>
          <p>
            Bottled directly at the natural artesian spring source in Chakwal, Pakistan. Naturally mineralized through virgin deep rock formations for peak purity and vital biological balance.
          </p>
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: '#93b5dd' }}>
            <div>📍 <strong>Location:</strong> Chakwal, Punjab, Pakistan</div>
            <div>📱 <strong>Main &amp; WhatsApp:</strong> <a href="https://wa.me/923711353951" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff' }}>0371 1353951</a></div>
            <div>👤 <strong>Syed Haider Ali:</strong> <a href="tel:+923135655252" style={{ color: '#ffffff' }}>0313 5655252</a></div>
            <div>✉️ <strong>Email:</strong> <a href="mailto:info@zahhbeverages.com" style={{ color: '#ffffff' }}>info@zahhbeverages.com</a></div>
          </div>
          <div style={{ marginTop: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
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
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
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
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
              Facebook
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation Hierarchy</h4>
          <ul>
            <li><a href="/pure-by-nature" onClick={(e) => handleNav(e, '/pure-by-nature')}>Pure by Nature</a></li>
            <li><a href="/our-source" onClick={(e) => handleNav(e, '/our-source')}>Our Source</a></li>
            <li><a href="/mineral-composition" onClick={(e) => handleNav(e, '/mineral-composition')}>Mineral Composition</a></li>
            <li><a href="/our-water" onClick={(e) => handleNav(e, '/our-water')}>Our Water</a></li>
            <li><a href="/our-bottles" onClick={(e) => handleNav(e, '/our-bottles')}>Our Bottles &amp; 3D Studio</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Quality &amp; Standards</h4>
          <ul>
            <li><a href="/quality-certification" onClick={(e) => handleNav(e, '/quality-certification')}>Cleanroom Standards</a></li>
            <li><a href="/sustainability" onClick={(e) => handleNav(e, '/sustainability')}>Sustainability &amp; Fleet</a></li>
            <li><a href="/contact-distribution" onClick={(e) => handleNav(e, '/contact-distribution')}>Contact &amp; Distribution</a></li>
            <li><a href="/#calculator">Batch Verifier</a></li>
            <li><a href="/#delivery">Direct Home Delivery</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Private Reserve Club</h4>
          <p style={{ fontSize: '0.86rem', color: '#93b5dd' }}>
            Receive exclusive seasonal batch allocations and priority delivery access.
          </p>
          <form className="footer-newsletter-input" onSubmit={(e) => { e.preventDefault(); alert('Welcome to the ZAHH Private Reserve Club.'); }}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit" className="btn btn-primary btn-sm">Join</button>
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <div>&copy; 2026 ZAHH Beverages • Project by MS Agro Food. All rights reserved. Sourced and bottled in Chakwal, Pakistan.</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#" style={{ color: '#93b5dd' }}>Privacy Policy</a>
          <a href="#" style={{ color: '#93b5dd' }}>Terms of Service</a>
          <a href="#" style={{ color: '#93b5dd' }}>Water Quality Disclosures</a>
        </div>
      </div>
    </footer>
  );
};
