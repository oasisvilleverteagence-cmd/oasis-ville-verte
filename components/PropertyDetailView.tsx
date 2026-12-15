'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types/property';
import { useApp } from '@/context/AppContext';
import { formatMAD, formatSurface, formatDate } from '@/lib/formatters';
import { validateMoroccanPhone, validateEmail, sanitizeText } from '@/lib/validation';
import { LightboxModal } from './LightboxModal';
import { PropertyCard } from './PropertyCard';
import { getImageFullUrl, getImageThumbUrl, isImageKitCdnUrl } from '@/lib/imageUtils';
import {
  Heart,
  Scale,
  Share2,
  Printer,
  Phone,
  MessageCircle,
  MapPin,
  Maximize2,
  Bed,
  Bath,
  Building,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  Video,
  Send,
  AlertCircle,
} from 'lucide-react';

interface PropertyDetailViewProps {
  property: Property;
  onBack: () => void;
}

export const PropertyDetailView: React.FC<PropertyDetailViewProps> = ({ property, onBack }) => {
  const {
    language,
    t,
    siteSettings,
    properties,
    toggleFavourite,
    isFavourite,
    comparedPropertyIds,
    toggleCompare,
    addPropertyInquiry,
  } = useApp();

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [copyToast, setCopyToast] = useState(false);

  // Inquiry Form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState(
    language === 'fr'
      ? `Bonjour, je souhaite obtenir plus d'informations et organiser une visite pour la propriété Réf: ${property.reference}.`
      : `Hello, I would like to receive additional details and schedule a private viewing for property Ref: ${property.reference}.`
  );
  const [requestVisit, setRequestVisit] = useState(true);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);

  const isFav = isFavourite(property.id);
  const isCompared = comparedPropertyIds.includes(property.id);
  const title = property.title[language] || property.title.fr;
  const description = property.description[language] || property.description.fr;
  const photos = property.photos.length > 0 ? property.photos : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'];

  const phoneRaw = siteSettings.phones.mobile1.replace(/\s+/g, '');
  const whatsappRaw = siteSettings.whatsapp.replace(/[^0-9]/g, '');

  const whatsappMsg =
    language === 'fr'
      ? `Bonjour Oasis Ville Verte Immo, je souhaite visiter la propriété Réf: ${property.reference} (${title}). Lien: ${typeof window !== 'undefined' ? window.location.href : ''}`
      : `Hello Oasis Ville Verte Immo, I would like to visit property Ref: ${property.reference} (${title}). Link: ${typeof window !== 'undefined' ? window.location.href : ''}`;

  const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(whatsappMsg)}`;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopyToast(true);
      setTimeout(() => setCopyToast(false), 3000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryError(null);

    if (!inquiryName.trim()) {
      setInquiryError(language === 'fr' ? 'Veuillez saisir votre nom.' : 'Please enter your name.');
      return;
    }

    const phoneVal = validateMoroccanPhone(inquiryPhone);
    if (!phoneVal.isValid) {
      setInquiryError(phoneVal.error || (language === 'fr' ? 'Numéro de téléphone invalide.' : 'Invalid phone number.'));
      return;
    }

    if (!validateEmail(inquiryEmail)) {
      setInquiryError(language === 'fr' ? 'Email invalide.' : 'Invalid email address.');
      return;
    }

    setIsSubmittingInquiry(true);
    try {
      await addPropertyInquiry({
        propertyId: property.id,
        propertyReference: property.reference,
        propertyTitle: title,
        name: sanitizeText(inquiryName),
        phone: phoneVal.formatted || inquiryPhone,
        email: sanitizeText(inquiryEmail),
        message: sanitizeText(inquiryMessage),
        visitRequested: requestVisit,
      });

      setInquirySubmitted(true);
    } catch (err) {
      setInquiryError(
        err instanceof Error
          ? err.message
          : language === 'fr'
            ? "Erreur lors de l'envoi de votre demande."
            : 'Error sending inquiry.'
      );
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  // Similar properties in same neighborhood or type
  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.neighborhood === property.neighborhood || p.type === property.type))
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      {/* Lightbox Modal */}
      <LightboxModal
        photos={photos}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={title}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-4 border-b border-[#D4AF37]/30 no-print">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#052E16] hover:text-[#B8860B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.detail.backToListings}</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Compare */}
            <button
              onClick={() => toggleCompare(property.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isCompared
                ? 'bg-[#D4AF37] text-[#052E16] border-[#D4AF37]'
                : 'bg-white text-slate-700 border-slate-300 hover:border-[#D4AF37]'
                }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{isCompared ? t.card.removeFromCompare : t.card.addToCompare}</span>
            </button>

            {/* Favorite */}
            <button
              onClick={() => toggleFavourite(property.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isFav
                ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                : 'bg-white text-slate-700 border-slate-300 hover:border-[#052E16]'
                }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#F5D77A]' : ''}`} />
              <span>{isFav ? t.card.saved : t.card.saveToFavorites}</span>
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white text-slate-700 border border-slate-300 hover:text-[#052E16] transition-colors relative cursor-pointer"
              title={t.detail.shareListing}
            >
              <Share2 className="w-4 h-4" />
              {copyToast && (
                <span className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-[#052E16] text-[#F5D77A] text-[10px] px-2 py-1 rounded shadow">
                  {t.detail.copiedLink}
                </span>
              )}
            </button>

            {/* Print */}
            <button
              onClick={handlePrint}
              className="p-2 rounded-full bg-white text-slate-700 border border-slate-300 hover:text-[#052E16] transition-colors cursor-pointer"
              title={t.detail.printSheet}
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title, Ref, and Price Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#052E16] text-[#F5D77A] text-xs font-bold px-3 py-1 rounded tracking-wider uppercase font-mono">
                {property.reference}
              </span>
              <span className="bg-[#D4AF37]/20 text-[#052E16] border border-[#D4AF37]/40 text-xs font-bold px-2.5 py-1 rounded tracking-wide uppercase">
                {property.transaction === 'sale' ? t.card.forSale : t.card.forRent}
              </span>
              {property.isExclusive && (
                <span className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] text-xs font-bold px-2.5 py-1 rounded uppercase shadow-sm">
                  {t.card.exclusive}
                </span>
              )}
            </div>

            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] leading-tight">
              {title}
            </h1>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 font-medium">
              <MapPin className="w-4 h-4 text-[#B8860B]" />
              <span>{property.neighborhood}, {property.city}</span>
              {property.address && <span className="text-slate-400">· {property.address}</span>}
            </div>
          </div>

          <div className="lg:text-right bg-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-sm shrink-0">
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block mb-0.5">
              {property.transaction === 'sale' ? (language === 'fr' ? 'Prix d\'acquisition' : 'Purchase Price') : (language === 'fr' ? 'Loyer mensuel' : 'Monthly Rental')}
            </span>
            <span className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#052E16] block">
              {formatMAD(property.price, language, { isRent: property.transaction === 'rent' })}
            </span>
            {property.surface > 0 && property.transaction === 'sale' && (
              <span className="text-xs text-[#B8860B] font-mono font-medium block mt-1">
                ~{formatMAD(Math.round(property.price / property.surface), language)} / m²
              </span>
            )}
          </div>
        </div>

        {/* Photo Gallery Grid with Lightbox Triggers */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4 mb-12 rounded-2xl overflow-hidden">
          {/* Main Large Photo */}
          <div
            onClick={() => {
              setLightboxIndex(0);
              setLightboxOpen(true);
            }}
            className="md:col-span-2 md:row-span-2 relative h-72 sm:h-96 md:h-[480px] group cursor-pointer overflow-hidden rounded-xl bg-slate-900"
          >
            <Image
              src={getImageFullUrl(photos[0], 1600)}
              alt={`${title} - Photo 1`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
              unoptimized={photos[0].startsWith('data:') || isImageKitCdnUrl(photos[0])}
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            <div className="absolute bottom-4 left-4 bg-black/60 text-[#F5D77A] text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{language === 'fr' ? 'Agrandir la galerie' : 'Open Lightbox'} ({photos.length})</span>
            </div>
          </div>

          {/* Secondary Thumbnail Photos */}
          {photos.slice(1, 5).map((photo, idx) => (
            <div
              key={idx}
              onClick={() => {
                setLightboxIndex(idx + 1);
                setLightboxOpen(true);
              }}
              className="relative h-44 sm:h-56 md:h-[232px] group cursor-pointer overflow-hidden rounded-xl bg-slate-900"
            >
              <Image
                src={getImageThumbUrl(photo, 600)}
                alt={`${title} - Photo ${idx + 2}`}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                unoptimized={photo.startsWith('data:') || isImageKitCdnUrl(photo)}
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>

        {/* 2-Column Content Layout: Left Specs & Description, Right Agent Action Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start">
          {/* Main Info Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Key Specs Card Grid */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16] mb-6">
                {t.detail.characteristics}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-500 block text-xs mb-1">{t.card.surface}</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Maximize2 className="w-4 h-4 text-[#B8860B]" />
                    <span>{formatSurface(property.surface, language)}</span>
                  </div>
                </div>

                {property.landArea && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{t.card.land}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Maximize2 className="w-4 h-4 text-[#B8860B]" />
                      <span>{formatSurface(property.landArea, language)}</span>
                    </div>
                  </div>
                )}

                {property.bedrooms > 0 && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{t.card.bedrooms}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Bed className="w-4 h-4 text-[#B8860B]" />
                      <span>{property.bedrooms}</span>
                    </div>
                  </div>
                )}

                {property.bathrooms > 0 && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{t.card.bathrooms}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Bath className="w-4 h-4 text-[#B8860B]" />
                      <span>{property.bathrooms}</span>
                    </div>
                  </div>
                )}

                <div>
                  <span className="text-slate-500 block text-xs mb-1">{language === 'fr' ? 'Type' : 'Property Type'}</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800 capitalize">
                    <Building className="w-4 h-4 text-[#B8860B]" />
                    <span>{property.type}</span>
                  </div>
                </div>

                {property.yearBuilt && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{language === 'fr' ? 'Année' : 'Year Built'}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Calendar className="w-4 h-4 text-[#B8860B]" />
                      <span>{property.yearBuilt}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed Description */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm space-y-4">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                {t.detail.description}
              </h2>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed font-light whitespace-pre-line space-y-4">
                {description}
              </div>
            </div>

            {/* Features & Amenities Checklist */}
            {property.features.length > 0 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm">
                <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16] mb-6">
                  {t.detail.featuresAndAmenities}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {property.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Virtual Tour Banner if available */}
            {property.virtualTourUrl && (
              <div className="bg-[#052E16] text-[#FAF7EF] p-6 rounded-2xl border border-[#D4AF37]/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0A3D1F] border border-[#D4AF37] flex items-center justify-center text-[#F5D77A]">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-[#FAF7EF]">
                      {t.detail.virtualTour}
                    </h3>
                    <p className="text-xs text-[#FAF7EF]/80">
                      {language === 'fr' ? 'Découvrez chaque volume en immersion 3D' : 'Experience every room in 3D walkthrough'}
                    </p>
                  </div>
                </div>

                <a
                  href={property.virtualTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold px-5 py-2.5 rounded-full text-xs hover:brightness-110 whitespace-nowrap"
                >
                  {t.detail.startVirtualTour}
                </a>
              </div>
            )}
          </div>

          {/* Right Action Sidebar (Agent Contact & WhatsApp) */}
          <div className="lg:col-span-4 space-y-6 sticky top-24 no-print">
            {/* Agent Contact Box */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border-2 border-[#D4AF37]/50 shadow-xl space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]">
                  <Image
                    src="/assets/aistudio/OVVI_Logo.webp"
                    alt="Agent Oasis Immo"
                    fill
                    loading="lazy"
                    sizes="48px"
                    className="object-contain bg-[#052E16]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                    {t.detail.agentName}
                  </h4>
                  <p className="text-xs text-[#B8860B] font-medium">{t.detail.agentRole}</p>
                </div>
              </div>

              {/* Instant Action Triggers (Call & WhatsApp) */}
              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-4 rounded-xl shadow hover:bg-[#20ba5a] transition-all text-xs sm:text-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.detail.sendWhatsapp}</span>
                </a>

                <a
                  href={`tel:${phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#052E16] text-[#F5D77A] hover:bg-[#0A3D1F] border border-[#D4AF37]/60 font-bold py-3 px-4 rounded-xl shadow transition-all text-xs sm:text-sm"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.detail.callDirect}</span>
                </a>
              </div>

              {/* Direct Booking / Inquiry Form */}
              <div className="pt-2">
                <h5 className="font-serif-luxury text-base font-bold text-[#052E16] mb-3">
                  {t.detail.scheduleVisit}
                </h5>

                {inquirySubmitted ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <p className="text-xs font-bold text-[#052E16]">
                      {language === 'fr' ? 'Demande envoyée avec succès !' : 'Inquiry sent successfully!'}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {language === 'fr' ? 'Notre conseiller vous rappellera sous peu.' : 'Our advisor will call you shortly.'}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3">
                    {inquiryError && (
                      <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded border border-red-200 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{inquiryError}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      required
                      placeholder={t.forms.fullName}
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <input
                      type="tel"
                      required
                      placeholder="+212 6 XX XX XX XX"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <input
                      type="email"
                      required
                      placeholder={t.forms.email}
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <textarea
                      rows={3}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-2.5 px-4 rounded-lg shadow text-xs hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{language === 'fr' ? 'Demander un rendez-vous' : 'Request Appointment'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties Section */}
        {similarProperties.length > 0 && (
          <div className="pt-12 border-t border-[#D4AF37]/30 no-print">
            <h2 className="font-serif-luxury text-3xl font-bold text-[#052E16] mb-8">
              {t.detail.similarProperties}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {similarProperties.map((simProp) => (
                <PropertyCard key={simProp.id} property={simProp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
