'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types/property';
import { useApp } from '@/context/AppContext';
import { formatMAD, formatSurface } from '@/lib/formatters';
import { Heart, Scale, Bed, Bath, Maximize2, MapPin, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { getImageThumbUrl, isImageKitCdnUrl } from '@/lib/imageUtils';


interface PropertyCardProps {
  property: Property;
  onSelect?: (property: Property) => void;
  layout?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  layout = 'grid',
}) => {
  const { language, t, toggleFavourite, isFavourite, comparedPropertyIds, toggleCompare, setSelectedProperty, setActiveView } = useApp();
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  const isFav = isFavourite(property.id);
  const isCompared = comparedPropertyIds.includes(property.id);

  const title = property.title[language] || property.title.fr;
  const photos = property.photos.length > 0 ? property.photos : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'];

  const rawPhoto = photos[currentPhotoIdx];
  const cardPhotoUrl = getImageThumbUrl(rawPhoto, 600);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(property);
    } else {
      setSelectedProperty(property);
      setActiveView('detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className={`group bg-white rounded-xl overflow-hidden border border-[#D4AF37]/25 shadow-sm hover:shadow-xl transition-all duration-300 flex cursor-pointer ${layout === 'list' ? 'flex-col md:flex-row' : 'flex-col'
        }`}
    >
      {/* Media / Photo Carousel Container */}
      <div className={`relative overflow-hidden bg-slate-900 ${layout === 'list' ? 'md:w-5/12 h-64 md:h-auto' : 'h-64'}`}>
        <Image
          src={cardPhotoUrl}
          alt={title}
          fill
          loading="lazy"
          unoptimized={rawPhoto.startsWith('data:') || isImageKitCdnUrl(rawPhoto)}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Dark subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

        {/* Badges Bar (Top Left) */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase text-white shadow ${property.transaction === 'sale' ? 'bg-[#052E16] border border-[#D4AF37]/50' : 'bg-[#0A3D1F] border border-[#D4AF37]/50'
              }`}
          >
            {property.transaction === 'sale' ? t.card.forSale : t.card.forRent}
          </span>
          {property.isExclusive && (
            <span className="text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] shadow">
              {t.card.exclusive}
            </span>
          )}
          {property.isNew && (
            <span className="text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase bg-emerald-800 text-white shadow">
              {t.card.new}
            </span>
          )}
          {property.isDemo && (
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-black/60 text-[#F5D77A] backdrop-blur-sm">
              DEMO
            </span>
          )}
        </div>

        {/* Quick Action Buttons (Top Right: Favorite & Compare) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          {/* Compare toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(property.id);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isCompared
              ? 'bg-[#D4AF37] text-[#052E16] shadow-md'
              : 'bg-black/40 text-white hover:bg-black/70 backdrop-blur-sm'
              }`}
            title={isCompared ? t.card.removeFromCompare : t.card.addToCompare}
            aria-label={t.card.addToCompare}
          >
            <Scale className="w-4 h-4" />
          </button>

          {/* Favorite toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavourite(property.id);
            }}
            className="w-8 h-8 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-all"
            title={t.card.saveToFavorites}
            aria-label={t.card.saveToFavorites}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${isFav ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-white'
                }`}
            />
          </button>
        </div>

        {/* Carousel Prev/Next Arrows (if multiple photos) */}
        {photos.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePrevPhoto}
              className="w-7 h-7 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextPhoto}
              className="w-7 h-7 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Photo Dots indicator */}
        {photos.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
            {photos.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentPhotoIdx ? 'bg-[#F5D77A] w-3' : 'bg-white/60'
                  }`}
              />
            ))}
          </div>
        )}

        {/* Property Reference Badge (Bottom Left) */}
        <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
          {property.reference}
        </div>
      </div>

      {/* Content Area */}
      <div className={`p-5 flex flex-col justify-between ${layout === 'list' ? 'md:w-7/12' : 'flex-1'}`}>
        <div>
          {/* Location & Neighborhood */}
          <div className="flex items-center gap-1 text-xs text-[#0A3D1F] font-semibold mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
            <span className="truncate">{property.neighborhood}, {property.city}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif-luxury text-lg md:text-xl font-bold text-[#10261A] group-hover:text-[#0A3D1F] transition-colors line-clamp-2 leading-snug mb-3">
            {title}
          </h3>

          {/* Key Specs Row */}
          <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-[#D4AF37]/20 text-xs text-slate-700 mb-4">
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-[#B8860B]" />
              <span className="font-medium">{formatSurface(property.surface, language)}</span>
            </div>
            {property.bedrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#B8860B]" />
                <span className="font-medium">
                  {property.bedrooms} {property.bedrooms > 1 ? (language === 'fr' ? 'ch.' : 'beds') : (language === 'fr' ? 'ch.' : 'bed')}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-slate-500">
                <span>—</span>
              </div>
            )}
            {property.bathrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5 text-[#B8860B]" />
                <span className="font-medium">
                  {property.bathrooms} {property.bathrooms > 1 ? (language === 'fr' ? 'sdb' : 'baths') : (language === 'fr' ? 'sdb' : 'bath')}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-slate-500">
                <span>—</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer: Price & Details CTA */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-slate-700 block uppercase tracking-wider font-medium">
              {property.transaction === 'sale' ? (language === 'fr' ? 'Prix de vente' : 'Price') : (language === 'fr' ? 'Loyer mensuel' : 'Monthly rent')}
            </span>
            <span className="font-cinzel text-base sm:text-lg font-bold text-[#052E16]">
              {formatMAD(property.price, language, { isRent: property.transaction === 'rent' })}
            </span>
          </div>

          <button
            type="button"
            className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#0A3D1F] text-[#FAF7EF] group-hover:bg-[#052E16] group-hover:text-[#F5D77A] border border-[#D4AF37]/40 transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.card.detailsBtn}
          </button>
        </div>
      </div>
    </article>
  );
};
