'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { formatMAD, formatSurface } from '@/lib/formatters';
import { Trash2, ArrowRight, Check, X, Scale } from 'lucide-react';
import { getImageThumbUrl, isImageKitCdnUrl } from '@/lib/imageUtils';

export const ComparatorView: React.FC = () => {
  const {
    properties,
    comparedPropertyIds,
    toggleCompare,
    clearCompare,
    language,
    t,
    setSelectedProperty,
    setActiveView,
  } = useApp();

  const comparedProperties = properties.filter((p) => comparedPropertyIds.includes(p.id));

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-1">
              <Scale className="w-3.5 h-3.5" />
              <span>{language === 'fr' ? 'Analyse Comparative' : 'Comparative Matrix'}</span>
            </div>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
              {t.comparator.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.comparator.subtitle}</p>
          </div>

          {comparedProperties.length > 0 && (
            <button
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800 self-start sm:self-auto cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.comparator.clearAll}</span>
            </button>
          )}
        </div>

        {comparedProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-4 shadow-sm">
            <Scale className="w-16 h-16 text-[#B8860B] mx-auto opacity-50" />
            <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
              {t.comparator.emptyMessage}
            </h3>
            <button
              onClick={() => setActiveView('buy')}
              className="px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow hover:bg-[#0A3D1F]"
            >
              {t.comparator.browseProperties}
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-lg overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-4 w-1/4 text-xs font-bold uppercase text-slate-500">
                    {t.comparator.criteria}
                  </th>
                  {comparedProperties.map((prop) => {
                    const thumbSrc = prop.photos[0]
                      ? getImageThumbUrl(prop.photos[0], 400)
                      : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80';

                    return (
                      <th key={prop.id} className="p-4 w-1/4 align-top">
                        <div className="space-y-2">
                          <div className="relative h-32 rounded-lg overflow-hidden bg-slate-100">
                            <Image
                              src={thumbSrc}
                              alt={prop.title[language]}
                              fill
                              loading="lazy"
                              sizes="200px"
                              unoptimized={
                                thumbSrc.startsWith('data:') || isImageKitCdnUrl(thumbSrc)
                              }
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] text-slate-500">
                              {prop.reference}
                            </span>
                            <button
                              onClick={() => toggleCompare(prop.id)}
                              className="text-red-500 hover:text-red-700 p-1"
                              title="Retirer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <h4 className="font-serif-luxury text-sm font-bold text-[#052E16] line-clamp-1">
                            {prop.title[language]}
                          </h4>
                        </div>
                      </th>
                    );
                  })}
                  {/* Empty slots placeholders if less than 3 */}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <th key={i} className="p-4 w-1/4 border-l border-dashed border-slate-200 text-center text-slate-400 font-light text-xs align-middle">
                      {language === 'fr' ? '+ Ajouter un bien' : '+ Add Property'}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {/* Price */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.price}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-cinzel text-sm font-bold text-[#052E16]">
                      {formatMAD(prop.price, language, { isRent: prop.transaction === 'rent' })}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Surface */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.surface}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium">
                      {formatSurface(prop.surface, language)}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Price per m2 */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.pricePerM2}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-mono text-[#B8860B] font-medium">
                      {prop.surface > 0
                        ? `${formatMAD(Math.round(prop.price / prop.surface), language)} / m²`
                        : '—'}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Bedrooms */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.bedrooms}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium">
                      {prop.bedrooms > 0 ? prop.bedrooms : '—'}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Bathrooms */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.bathrooms}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium">
                      {prop.bathrooms > 0 ? prop.bathrooms : '—'}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Neighborhood */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.neighborhood}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium text-[#0A3D1F]">
                      {prop.neighborhood}, {prop.city}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Features */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.features}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {prop.features.slice(0, 4).map((f, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px]">
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Action button */}
                <tr>
                  <td className="p-4 font-semibold text-slate-900" />
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4">
                      <button
                        onClick={() => {
                          setSelectedProperty(prop);
                          setActiveView('detail');
                        }}
                        className="w-full py-2 px-3 bg-[#052E16] text-[#F5D77A] rounded-lg text-xs font-bold hover:bg-[#0A3D1F] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{t.card.detailsBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
