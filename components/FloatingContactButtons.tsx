'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Phone, MessageCircle } from 'lucide-react';

export const FloatingContactButtons: React.FC = () => {
  const { siteSettings, language, selectedProperty } = useApp();

  const phoneRaw = siteSettings.phones.mobile1.replace(/\s+/g, '');
  const whatsappRaw = siteSettings.whatsapp.replace(/[^0-9]/g, '');

  const defaultMsg =
    language === 'fr'
      ? selectedProperty
        ? `Bonjour Oasis Ville Verte Immo, je suis intéressé(e) par le bien Réf: ${selectedProperty.reference} (${selectedProperty.title.fr}). Pourriez-vous me renseigner ?`
        : `Bonjour Oasis Ville Verte Immo, je souhaite avoir des renseignements sur vos opportunités immobilières à Bouskoura et Casablanca.`
      : selectedProperty
      ? `Hello Oasis Ville Verte Immo, I am interested in property Ref: ${selectedProperty.reference} (${selectedProperty.title.en}). Could you please share more details?`
      : `Hello Oasis Ville Verte Immo, I would like to inquire about real estate opportunities in Bouskoura and Casablanca.`;

  const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Floating Call Button on Mobile */}
      <a
        href={`tel:${phoneRaw}`}
        className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-[#052E16] text-[#F5D77A] border-2 border-[#D4AF37] shadow-xl hover:scale-105 transition-transform"
        aria-label="Appeler Oasis Ville Verte Immo"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl hover:bg-[#20ba5a] hover:scale-105 transition-all"
        aria-label="Contacter Oasis Ville Verte Immo par WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide">
          {language === 'fr' ? 'WhatsApp Direct' : 'WhatsApp Us'}
        </span>
      </a>
    </div>
  );
};
