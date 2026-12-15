'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { StatsBand } from '@/components/StatsBand';
import { PropertyCard } from '@/components/PropertyCard';
import { ExclusivesSection } from '@/components/ExclusivesSection';
import { LandSection } from '@/components/LandSection';
import { StrengthsSection } from '@/components/StrengthsSection';
import { ProcessSection } from '@/components/ProcessSection';
import { NeighborhoodsSection } from '@/components/NeighborhoodsSection';
import { MortgageCalculator } from '@/components/MortgageCalculator';
import { EstimateBanner } from '@/components/EstimateBanner';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { BlogSection } from '@/components/BlogSection';
import { ContactSection } from '@/components/ContactSection';
import { FloatingContactButtons } from '@/components/FloatingContactButtons';
import { CookieBanner } from '@/components/CookieBanner';
import { PropertyDetailView } from '@/components/PropertyDetailView';
import { ListingsView } from '@/components/ListingsView';
import { EstimationView } from '@/components/EstimationView';
import { ComparatorView } from '@/components/ComparatorView';
import { FavouritesView } from '@/components/FavouritesView';
import { BlogView } from '@/components/BlogView';
import { NeighborhoodsView } from '@/components/NeighborhoodsView';
import { AboutView } from '@/components/AboutView';
import { LegalView } from '@/components/LegalView';
import { AdminView } from '@/components/AdminView';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const {
    activeView,
    setActiveView,
    selectedProperty,
    setSelectedProperty,
    properties,
    language,
    t,
  } = useApp();

  const [heroSearch, setHeroSearch] = useState<{
    targetView: 'buy' | 'rent' | 'land';
    params: {
      transaction?: any;
      type?: any;
      city?: any;
      neighborhood?: any;
      maxPrice?: number;
      minSurface?: number;
    };
  } | null>(null);

  const handleHeroSearch = (params: any) => {
    const targetView =
      params.transaction === 'rent'
        ? 'rent'
        : params.type === 'land'
          ? 'land'
          : 'buy';
    setHeroSearch({ targetView, params });
    setActiveView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeHeroParams =
    heroSearch && heroSearch.targetView === activeView ? heroSearch.params : null;

  const latestProperties = properties.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7EF] text-[#10261A]">
      {/* Global Luxury Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {selectedProperty ? (
          <PropertyDetailView
            property={selectedProperty}
            onBack={() => {
              setSelectedProperty(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeView === 'buy' ? (
          <ListingsView
            key={`buy-${activeHeroParams ? JSON.stringify(activeHeroParams) : 'nav'}`}
            initialTransaction={
              activeHeroParams?.transaction && activeHeroParams.transaction !== 'all'
                ? activeHeroParams.transaction
                : 'sale'
            }
            initialType={activeHeroParams?.type || 'all'}
            initialCity={activeHeroParams?.city || 'all'}
            initialNeighborhood={activeHeroParams?.neighborhood || 'all'}
            initialMaxPrice={activeHeroParams?.maxPrice}
            initialMinSurface={activeHeroParams?.minSurface}
          />
        ) : activeView === 'rent' ? (
          <ListingsView
            key={`rent-${activeHeroParams ? JSON.stringify(activeHeroParams) : 'nav'}`}
            initialTransaction="rent"
            initialType={activeHeroParams?.type || 'all'}
            initialCity={activeHeroParams?.city || 'all'}
            initialNeighborhood={activeHeroParams?.neighborhood || 'all'}
            initialMaxPrice={activeHeroParams?.maxPrice}
            initialMinSurface={activeHeroParams?.minSurface}
          />
        ) : activeView === 'land' ? (
          <ListingsView
            key={`land-${activeHeroParams ? JSON.stringify(activeHeroParams) : 'nav'}`}
            initialType="land"
            initialCity={activeHeroParams?.city || 'all'}
            initialNeighborhood={activeHeroParams?.neighborhood || 'all'}
            initialMaxPrice={activeHeroParams?.maxPrice}
            initialMinSurface={activeHeroParams?.minSurface}
          />
        ) : activeView === 'neighborhoods' ? (
          <NeighborhoodsView />
        ) : activeView === 'estimate' ? (
          <EstimationView />
        ) : activeView === 'blog' ? (
          <BlogView />
        ) : activeView === 'about' ? (
          <AboutView />
        ) : activeView === 'contact' ? (
          <div className="pt-20">
            <ContactSection />
          </div>
        ) : activeView === 'compare' ? (
          <ComparatorView />
        ) : activeView === 'favorites' ? (
          <FavouritesView />
        ) : activeView === 'admin' ? (
          <AdminView />
        ) : activeView === 'legal' ? (
          <LegalView type="legal" />
        ) : activeView === 'privacy' ? (
          <LegalView type="privacy" />
        ) : (
          /* HOME PAGE VIEW */
          <div className="space-y-0">
            {/* 1. Hero with Floating Multi-Criteria Search */}
            <Hero onSearch={handleHeroSearch} />

            {/* 2. Animated Stats Band */}
            <StatsBand />

            {/* 3. Latest Properties Showcase (6 cards) */}
            <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'fr' ? 'Nouveautés Récentes' : 'Recent Arrivals'}</span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
                    {t.sections.latestListingsTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-light mt-2 max-w-xl">
                    {t.sections.latestListingsSubtitle}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setActiveView('buy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A3D1F] hover:text-[#B8860B] self-start md:self-auto group cursor-pointer"
                >
                  <span>{t.sections.viewAllListings}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {latestProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            </section>

            {/* 4. Sale & Rent Exclusives Carousel/Grid */}
            <ExclusivesSection />

            {/* 5. Land in Bouskoura Spotlight Block */}
            <LandSection />

            {/* 6. Why Oasis Ville Verte Immo: 6 Strengths */}
            <StrengthsSection />

            {/* 7. 4-Step Client Journey */}
            <ProcessSection />

            {/* 8. 13 Neighborhood Tiles */}
            <NeighborhoodsSection
              onSelectArea={() => {
                setActiveView('buy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 9. Mortgage Calculator in Brand Colors */}
            <MortgageCalculator />

            {/* 10. Estimate Your Property Banner CTA */}
            <EstimateBanner />

            {/* 11. Client Testimonials */}
            <TestimonialsSection />

            {/* 12. 3 Latest Blog / Guide Cards */}
            <BlogSection />

            {/* 13. Contact Block: Form, Phones, Hours, Address & Map */}
            <ContactSection />
          </div>
        )}
      </main>

      {/* Global Luxury Footer with Thin Gold Wave */}
      <Footer />

      {/* Floating Action Buttons */}
      <FloatingContactButtons />

      {/* Cookie Consent Banner */}
      <CookieBanner />
    </div>
  );
}
