'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#052E16] text-[#FAF7EF] flex flex-col items-center justify-center p-6 text-center">

      {/* Agency Logo */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-6 shrink-0">
        <Image
          src="/assets/aistudio/OVVI_Logo.webp"
          alt="Oasis Ville Verte Immo"
          fill
          priority
          sizes="(max-width: 640px) 176px, 208px"
          className="object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      <h1 className="font-serif-luxury text-6xl sm:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] mb-4">
        404
      </h1>

      <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FAF7EF] mb-4 max-w-md">
        Cette page semble introuvable dans notre oasis
      </h2>

      <p className="text-sm text-[#FAF7EF]/80 font-light max-w-md mb-8 leading-relaxed">
        La propriété ou la page recherchée a peut-être été déplacée, vendue ou n&apos;est plus disponible.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold px-6 py-3 rounded-full text-xs sm:text-sm tracking-wide shadow-xl hover:brightness-110 transition-all"
      >
        <Home className="w-4 h-4" />
        <span>Retourner à l&apos;accueil</span>
      </Link>
    </div>
  );
}