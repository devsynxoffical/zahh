import React from 'react';
import { Hero } from '../components/Hero';
import { FeaturesQuad } from '../components/FeaturesQuad';
import { GeologicalOrigin } from '../components/GeologicalOrigin';
import { MineralDiagram } from '../components/MineralDiagram';
import { MultipackStudio } from '../components/MultipackStudio';
import { VesselStudio } from '../components/VesselStudio';
import { CinemaTheatre } from '../components/CinemaTheatre';
import { HydrationCalculator } from '../components/HydrationCalculator';
import { FactoryGallery } from '../components/FactoryGallery';
import { DeliveryBooking } from '../components/DeliveryBooking';
import { LifestyleMosaic } from '../components/LifestyleMosaic';
import { BatchVerifier } from '../components/BatchVerifier';

export const HomePage: React.FC = () => {
  return (
    <main className="home-page-flow">
      {/* 1. Hero with Ozonized 3D Bottle Showcase */}
      <Hero />

      {/* 2. Aquaterias 4-Feature Quad Strip with bespoke SVG icons */}
      <FeaturesQuad />

      {/* 3. Geological Origin: The 30-Year Geological Journey */}
      <GeologicalOrigin />

      {/* 4. Aquaterias Central Mineral Diagram */}
      <MineralDiagram />

      {/* 5. Interactive 500ml & 1500ml Pack Studio (Single, 6, 8, 10 packs) */}
      <MultipackStudio />

      {/* 6. Form Follows Purity: Unified 3D Orbit & In-Hand Ergonomics Studio */}
      <VesselStudio />

      {/* 7. 4K Cinema Video Theatre (Turntable, Dolly Push-In, Condensation) */}
      <CinemaTheatre />

      {/* 8. Bio-Physiological Hydration Calculator */}
      <HydrationCalculator />

      {/* 9. Cleanroom Factory Automation Tour */}
      <FactoryGallery />

      {/* 10. Freshter Direct Electric Delivery Service */}
      <DeliveryBooking />

      {/* 11. Fine Dining & Endurance Lifestyle Mosaic */}
      <LifestyleMosaic />

      {/* 12. Digital Provenance & Lab Certificate Verifier */}
      <BatchVerifier />
    </main>
  );
};

