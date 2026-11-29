import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { totalCount, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const navLinks = [
    { label: 'Pure by Nature', path: '/pure-by-nature' },
    { label: 'Our Source', path: '/our-source' },
    { label: 'Mineral Composition', path: '/mineral-composition' },
    { label: 'Our Water', path: '/our-water' },
    { label: 'Our Bottles', path: '/our-bottles' },
    { label: 'Quality & Certification', path: '/quality-certification' },
    { label: 'Sustainability', path: '/sustainability' },
    { label: 'Contact', path: '/contact-distribution' }
  ];

  return (
    <header className="site-header">
      <nav className={`clean-navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main Navigation">
        <div className="clean-nav-container">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="clean-logo"
            aria-label="ZAHH Ozonized Mineral Water"
          >
            <img
              src="/logo/logo_header_clean.webp"
              alt="ZAHH Ozonized Mineral Water"
              className="clean-logo-img"
              loading="eager"
              decoding="async"
              width="140"
              height="38"
            />
          </a>

          {/* Desktop Navigation Links */}
          <ul className="clean-nav-links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`clean-nav-item ${currentPath === link.path ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Utilities: Minimalist Cart Icon */}
          <div className="clean-nav-actions">
            <button
              className="clean-cart-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="View Cart"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              {totalCount > 0 && <span className="clean-cart-badge">{totalCount}</span>}
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              className={`clean-mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`clean-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="clean-drawer-content">
          <div className="clean-drawer-header">
            <span className="clean-drawer-logo">ZAHH</span>
            <button
              className="clean-drawer-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          <ul className="clean-drawer-list">
            {navLinks.map((link, idx) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`clean-drawer-item ${currentPath === link.path ? 'active' : ''}`}
                >
                  <span className="clean-drawer-num">0{idx + 1}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="clean-drawer-footer">
            <a href="tel:+923711353951" className="clean-drawer-phone">
              Main Concierge: 0371 1353951
            </a>
            <a href="tel:+923135655252" className="clean-drawer-phone" style={{ marginTop: '4px', fontSize: '0.85rem' }}>
              Syed Haider Ali: 0313 5655252
            </a>
            <button
              onClick={(e) => handleLinkClick(e, '/our-bottles')}
              className="clean-order-btn full-width"
            >
              Order ZAHH Reserve
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
