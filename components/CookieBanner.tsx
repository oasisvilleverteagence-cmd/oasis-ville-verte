'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Cookie } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const { cookieConsent, setCookieConsent, t, setActiveView } = useApp();

  if (cookieConsent !== null) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-[#052E16]/95 backdrop-blur-md border-t border-[#D4AF37]/40 text-[#FAF7EF] shadow-2xl animate-fade-in">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs md:text-sm">
          <Cookie className="w-5 h-5 text-[#D4AF37] shrink-0" />
          <p className="leading-relaxed text-[#FAF7EF]/90">
            {t.cookie.message}{' '}
            <button
              onClick={() => setActiveView('privacy')}
              className="text-[#F5D77A] underline hover:text-white"
            >
              {t.cookie.learnMore}
            </button>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setCookieConsent(false)}
            className="px-4 py-1.5 text-xs font-medium text-[#FAF7EF]/80 hover:text-white border border-white/20 rounded-md transition-colors cursor-pointer"
          >
            {t.cookie.decline}
          </button>
          <button
            onClick={() => setCookieConsent(true)}
            className="px-5 py-1.5 text-xs font-bold text-[#052E16] bg-gradient-to-r from-[#B8860B] to-[#F5D77A] rounded-md shadow hover:brightness-110 transition-all cursor-pointer"
          >
            {t.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
};
