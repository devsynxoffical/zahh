import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { FloatingContactButtons } from './components/FloatingContactButtons';

// Pages
import { HomePage } from './pages/HomePage';
import { PureByNaturePage } from './pages/PureByNaturePage';
import { OurSourcePage } from './pages/OurSourcePage';
import { MineralCompositionPage } from './pages/MineralCompositionPage';
import { OurWaterPage } from './pages/OurWaterPage';
import { OurBottlesPage } from './pages/OurBottlesPage';
import { QualityCertificationPage } from './pages/QualityCertificationPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { ContactDistributionPage } from './pages/ContactDistributionPage';

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    // If hash link on same page
    if (path.startsWith('/#')) {
      const hash = path.substring(2);
      if (currentPath !== '/' && currentPath !== '/index.html') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render the appropriate sub-page based on current path
  const renderCurrentPage = () => {
    const normalized = currentPath.toLowerCase().replace(/\.html$/, '');

    switch (normalized) {
      case '':
      case '/':
      case '/index':
        return <HomePage />;
      case '/pure-by-nature':
        return <PureByNaturePage onNavigate={navigate} />;
      case '/our-source':
        return <OurSourcePage onNavigate={navigate} />;
      case '/mineral-composition':
        return <MineralCompositionPage onNavigate={navigate} />;
      case '/our-water':
        return <OurWaterPage onNavigate={navigate} />;
      case '/our-bottles':
        return <OurBottlesPage onNavigate={navigate} />;
      case '/quality-certification':
        return <QualityCertificationPage onNavigate={navigate} />;
      case '/sustainability':
        return <SustainabilityPage onNavigate={navigate} />;
      case '/contact-distribution':
        return <ContactDistributionPage onNavigate={navigate} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <CartProvider>
      <div className="app-shell">
        {/* Sticky Header with Telephone and Cart */}
        <Navbar currentPath={currentPath} onNavigate={navigate} />

        {/* Dynamic Route View */}
        {renderCurrentPage()}

        {/* Slide-out Cart Drawer */}
        <CartDrawer onNavigate={navigate} />

        {/* Global Toast Notification */}
        <Toast />

        {/* Floating WhatsApp & Email Contact Buttons */}
        <FloatingContactButtons />

        {/* Footer */}
        <Footer onNavigate={navigate} />
      </div>
    </CartProvider>
  );
};

export default App;
