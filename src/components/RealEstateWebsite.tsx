import React from 'react';
import { BackgroundCanvas } from './BackgroundCanvas';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { GallerySection } from './GallerySection';
import { DifferentialsSection } from './DifferentialsSection';
import { LocationSection } from './LocationSection';
import { FinalCtaSection } from './FinalCtaSection';
import { Footer } from './Footer';

export const RealEstateWebsite: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white font-['DM_Sans',sans-serif] selection:bg-white selection:text-black relative">
      {/* 600-Frame Smooth Scroll Canvas in Background */}
      <BackgroundCanvas />

      {/* Website Navigation Header */}
      <Header />

      {/* Progressive Content Sections rendered over the animated background */}
      <main className="pt-20 sm:pt-24 relative z-10">
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <DifferentialsSection />
        <LocationSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
};
