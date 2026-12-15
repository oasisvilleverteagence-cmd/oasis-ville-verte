'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { Phone, Heart, Scale, Menu, X, Globe, ChevronRight } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    favourites,
    comparedPropertyIds,
    siteSettings,
    activeView,
    setActiveView,
    setSelectedProperty,
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: string) => {
    setSelectedProperty(null);
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'buy', label: t.nav.buy },
    { id: 'rent', label: t.nav.rent },
    { id: 'land', label: t.nav.land },
    { id: 'neighborhoods', label: t.nav.neighborhoods },
    { id: 'estimate', label: t.nav.estimate },
    { id: 'blog', label: t.nav.blog },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#052E16]/95 backdrop-blur-md shadow-lg border-b border-[#D4AF37]/30 py-2.5'
          : 'bg-gradient-to-b from-[#052E16]/90 via-[#052E16]/60 to-transparent py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo Brand Zone */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            aria-label="Oasis Ville Verte Immo Home"
          >
            <div className="relative w-20 h-16 sm:w-24 sm:h-20 overflow-hidden rounded-md transition-transform duration-300 group-hover:scale-105 shrink-0">
              <Image
                src="/assets/aistudio/OVVI_Logo.webp"
                alt="Oasis Ville Verte Immo Logo"
                fill
                priority
                // sizes="(max-width: 640px) 48px, 56px"
                sizes="(max-width: 640px) 80px, 96px"
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* <div className="hidden sm:block">
              <span className="font-cinzel text-base md:text-lg font-bold tracking-wider text-[#FAF7EF] uppercase block leading-tight group-hover:text-[#F5D77A] transition-colors">
                Oasis Ville Verte
              </span>
              <span className="text-[10px] tracking-widest text-[#D4AF37] font-medium uppercase block">
                Immobilier Bouskoura
              </span>
            </div> */}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2.5 py-1.5 text-xs xl:text-sm font-medium transition-all rounded whitespace-nowrap cursor-pointer ${isActive
                    ? 'text-[#F5D77A] font-semibold border-b-2 border-[#D4AF37]'
                    : 'text-[#FAF7EF]/90 hover:text-[#F5D77A] hover:bg-white/5'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center bg-[#0A3D1F] border border-[#D4AF37]/40 rounded-full px-2 py-1 text-xs font-semibold text-[#FAF7EF]">
              <Globe className="w-3.5 h-3.5 mr-1.5 text-[#D4AF37]" aria-hidden="true" />
              <button
                onClick={() => setLanguage('fr')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${language === 'fr' ? 'text-[#052E16] bg-[#D4AF37] font-bold' : 'hover:text-[#F5D77A]'
                  }`}
                aria-label="Passer en Français"
              >
                FR
              </button>
              <span className="text-[#D4AF37]/50 mx-0.5">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${language === 'en' ? 'text-[#052E16] bg-[#D4AF37] font-bold' : 'hover:text-[#F5D77A]'
                  }`}
                aria-label="Switch to English"
              >
                EN
              </button>
            </div>

            {/* Compare Counter Button */}
            <button
              onClick={() => handleNavClick('compare')}
              className="relative p-2 text-[#FAF7EF] hover:text-[#F5D77A] transition-colors rounded-full hover:bg-white/10 cursor-pointer"
              title={t.nav.compare}
              aria-label={t.nav.compare}
            >
              <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
              {comparedPropertyIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#052E16] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
                  {comparedPropertyIds.length}
                </span>
              )}
            </button>

            {/* Favourites Counter Button */}
            <button
              onClick={() => handleNavClick('favorites')}
              className="relative p-2 text-[#FAF7EF] hover:text-[#F5D77A] transition-colors rounded-full hover:bg-white/10 cursor-pointer"
              title={t.nav.favourites}
              aria-label={t.nav.favourites}
            >
              <Heart
                className={`w-4 h-4 sm:w-5 sm:h-5 ${favourites.length > 0 ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-[#FAF7EF]'
                  }`}
              />
              {favourites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#052E16] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
                  {favourites.length}
                </span>
              )}
            </button>

            {/* Direct Call Button (Desktop) */}
            <a
              href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`}
              className="hidden md:inline-flex items-center gap-1.5 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-md hover:brightness-110 transition-all whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteSettings.phones.mobile1}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#FAF7EF] hover:text-[#F5D77A] rounded-md focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#052E16]/98 backdrop-blur-xl text-[#FAF7EF] animate-fade-in">
          <div className="flex items-center justify-between p-4 border-b border-[#D4AF37]/20">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image
                  src="/assets/aistudio/OVVI_Logo.webp"
                  alt="Logo"
                  fill
                  loading="lazy"
                  sizes="40px"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-cinzel text-sm font-bold text-[#F5D77A]">Oasis Ville Verte</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#FAF7EF] hover:text-[#D4AF37]"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between py-2.5 text-base font-medium border-b border-white/5 cursor-pointer ${activeView === item.id ? 'text-[#F5D77A] font-bold' : 'text-[#FAF7EF]'
                  }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            ))}

            <div className="pt-4 border-t border-[#D4AF37]/30 space-y-3">
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full text-left py-2 text-sm text-[#D4AF37] hover:underline"
              >
                {t.nav.admin}
              </button>

              <a
                href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] font-bold py-3 rounded-lg shadow"
              >
                <Phone className="w-4 h-4" />
                <span>{t.hero.callNow}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
