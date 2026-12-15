'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { GoldWaveDivider } from './GoldWaveDivider';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteSettings, language, setLanguage, t, setActiveView, setSelectedProperty } = useApp();

  const handleNavClick = (view: string) => {
    setSelectedProperty(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#052E16] text-[#FAF7EF] pt-12 pb-8 border-t border-[#D4AF37]/30 overflow-hidden">
      {/* Decorative Gold Wave divider at the top */}
      <GoldWaveDivider className="absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Top Agency Branding & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16 shrink-0">
                <Image
                  src="/assets/aistudio/OVVI_Logo.webp"
                  alt="Oasis Ville Verte Immo"
                  fill
                  loading="lazy"
                  sizes="64px"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-cinzel text-xl font-bold tracking-wider text-[#FAF7EF] block">
                  OASIS VILLE VERTE IMMO
                </span>
                <span className="text-xs text-[#D4AF37] tracking-widest uppercase block font-medium">
                  {language === 'fr' ? 'Immobilier de prestige à Bouskoura' : 'Luxury Real Estate in Bouskoura'}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#FAF7EF]/80 leading-relaxed font-light max-w-md">
              {siteSettings.tagline[language]}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={siteSettings.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#0A3D1F] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#052E16] transition-all"
                aria-label="Facebook Oasis Ville Verte Immo"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#0A3D1F] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#052E16] transition-all"
                aria-label="Instagram Oasis Ville Verte Immo"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <div className="text-xs text-[#FAF7EF]/70 flex items-center gap-1.5 ml-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>{language === 'fr' ? 'Agence Référencée & Titres Certifiés' : 'Vetted & Registered Agency'}</span>
              </div>
            </div>
          </div>

          {/* Quick Direct Contacts */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0A3D1F]/60 p-6 rounded-xl border border-[#D4AF37]/20">
            <div className="space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-[#F5D77A] tracking-wider uppercase">
                {language === 'fr' ? 'Permanence Téléphonique' : 'Direct Phone Lines'}
              </h4>
              <div className="space-y-1.5 text-xs text-[#FAF7EF]/90">
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                    {siteSettings.phones.mobile1} (WhatsApp)
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`tel:${siteSettings.phones.mobile2.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                    {siteSettings.phones.mobile2}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`tel:${siteSettings.phones.fixed.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                    {siteSettings.phones.fixed} (Fixe Agence)
                  </a>
                </p>
                <p className="flex items-center gap-2 pt-1">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`mailto:${siteSettings.email}`} className="hover:text-[#F5D77A]">
                    {siteSettings.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-[#F5D77A] tracking-wider uppercase">
                {language === 'fr' ? 'Notre Agence à Casablanca' : 'Agency Office'}
              </h4>
              <p className="text-xs text-[#FAF7EF]/80 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteSettings.address.fullFormatted}</span>
              </p>
              <p className="text-xs text-[#FAF7EF]/80 flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteSettings.openingHours[language]}</span>
              </p>
              <div className="pt-1">
                <a
                  href={siteSettings.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#F5D77A] font-semibold hover:underline"
                >
                  <span>{language === 'fr' ? 'Itinéraire Google Maps' : 'Google Maps Directions'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-column Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-10 text-xs">
          {/* Quartiers */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colNeighborhoods}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Bouskoura Ville Verte
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Bouskoura Golf City
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Dar Bouazza & Tamaris
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Californie
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Casablanca Finance City (CFC)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Anfa & Triangle d&apos;Or
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Gauthier & Racine
                </button>
              </li>
            </ul>
          </div>

          {/* À la vente */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colForSale}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Villas à vendre Bouskoura' : 'Villas for sale Bouskoura'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('land')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Terrains titrés Bouskoura' : 'Titled land Bouskoura'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Appartements de prestige' : 'High standing apartments'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Villas Dar Bouazza' : 'Villas Dar Bouazza'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Demeures de maître Californie' : 'Master estates Californie'}
                </button>
              </li>
            </ul>
          </div>

          {/* À la location */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colForRent}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Villas meublées longue durée' : 'Furnished luxury villas'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Appartements meublés CFC' : 'Furnished apartments CFC'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Appartements Racine & Gauthier' : 'Apartments Racine & Gauthier'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Bureaux Crystal Office' : 'Offices Crystal Office'}
                </button>
              </li>
            </ul>
          </div>

          {/* L'Agence */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colAgency}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('estimate')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.estimate}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('compare')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.compare}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('favorites')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.favourites}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Guide & Conseils */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colGuide}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? "S'installer à Bouskoura en 2026" : "Living in Bouskoura in 2026"}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Acheter un terrain titré au Maroc' : 'Buying titled land in Morocco'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Louer ou acheter à Casablanca' : 'Rent or Buy in Casablanca'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Conseils fiscaux & notariaux' : 'Notary & Tax Guidance'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF7EF]/60">
          <p>© 2026 Oasis Ville Verte Immo. {t.footer.allRightsReserved}</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick('legal')}
              className="hover:text-[#F5D77A] transition-colors"
            >
              {t.footer.legalNotice}
            </button>
            <button
              onClick={() => handleNavClick('privacy')}
              className="hover:text-[#F5D77A] transition-colors"
            >
              {t.footer.privacyPolicy}
            </button>
            <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
              <span>Langue :</span>
              <button
                onClick={() => setLanguage('fr')}
                className={`font-semibold cursor-pointer ${language === 'fr' ? 'underline' : 'opacity-70'}`}
              >
                FR
              </button>
              <span>/</span>
              <button
                onClick={() => setLanguage('en')}
                className={`font-semibold cursor-pointer ${language === 'en' ? 'underline' : 'opacity-70'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
