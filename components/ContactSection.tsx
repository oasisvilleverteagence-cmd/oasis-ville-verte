'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { validateMoroccanPhone, validateEmail, sanitizeText } from '@/lib/validation';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { siteSettings, language, t, addContactMessage } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<'buy' | 'rent' | 'sell' | 'estimate' | 'other'>('buy');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError(language === 'fr' ? 'Veuillez renseigner votre nom.' : 'Please enter your full name.');
      return;
    }

    const phoneValidation = validateMoroccanPhone(phone);
    if (!phoneValidation.isValid) {
      setFormError(
        phoneValidation.error ||
        (language === 'fr'
          ? 'Format de téléphone invalide (+212 6/7/5... ou 06/07/05...).'
          : 'Invalid Moroccan phone number.')
      );
      return;
    }

    if (!validateEmail(email)) {
      setFormError(language === 'fr' ? 'Veuillez saisir une adresse email valide.' : 'Please enter a valid email address.');
      return;
    }

    if (!consent) {
      setFormError(language === 'fr' ? 'Veuillez accepter les conditions de confidentialité.' : 'Please accept the privacy consent.');
      return;
    }

    setIsSubmitting(true);
    try {
      await addContactMessage({
        name: sanitizeText(name),
        phone: phoneValidation.formatted || phone,
        email: sanitizeText(email),
        projectType,
        message: sanitizeText(message),
        consent,
      });

      setIsSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setConsent(false);
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : language === 'fr'
            ? "Erreur lors de l'envoi du message. Veuillez réessayer."
            : 'Error submitting your message. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
            {language === 'fr' ? 'À Votre Écoute' : 'Get in Touch'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-4">
            {t.sections.contactTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.sections.contactSubtitle}
          </p>
        </div>

        {/* 2-Column Grid: Form & Info/Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16] mb-6">
              {language === 'fr' ? 'Envoyez-nous un message' : 'Send Us an Inquiry'}
            </h3>

            {isSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-3 animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-[#0A3D1F] mx-auto" />
                <h4 className="font-serif-luxury text-xl font-bold text-[#052E16]">
                  {t.forms.successTitle}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                  {t.forms.successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-5 py-2 text-xs font-bold rounded-full bg-[#052E16] text-[#FAF7EF] hover:bg-[#0A3D1F]"
                >
                  {language === 'fr' ? 'Nouveau message' : 'Send another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div className="p-3 bg-red-50 border border-red-300 rounded-lg text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.fullName} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="M. / Mme Nom & Prénom"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.phone} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+212 6 XX XX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.email} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="exemple@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label htmlFor="contact-project" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.projectType}
                    </label>
                    <select
                      id="contact-project"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as any)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      <option value="buy">{t.forms.projectBuy}</option>
                      <option value="rent">{t.forms.projectRent}</option>
                      <option value="sell">{t.forms.projectSell}</option>
                      <option value="estimate">{t.forms.projectEstimate}</option>
                      <option value="other">{t.forms.projectOther}</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forms.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder={t.forms.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                {/* RGPD Consent */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="consent-check"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#052E16] w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="consent-check" className="text-[11px] text-slate-600 leading-tight cursor-pointer">
                    {t.forms.rgpdConsent}
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-3.5 px-6 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.forms.sending : t.forms.submit}</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Coordinates & Map Block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#052E16] text-[#FAF7EF] p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/40 shadow-xl space-y-6">
              <div>
                <span className="font-cinzel text-xs font-bold text-[#F5D77A] uppercase tracking-widest block mb-1">
                  {language === 'fr' ? 'Bouskoura & Casablanca' : 'Bouskoura & Casablanca'}
                </span>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF7EF]">
                  Oasis Ville Verte Immo
                </h3>
              </div>

              <div className="space-y-3.5 text-xs sm:text-sm text-[#FAF7EF]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{siteSettings.address.fullFormatted}</p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>
                      <a href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A] font-semibold">
                        {siteSettings.phones.mobile1}
                      </a>{' '}
                      <span className="text-white/60">(WhatsApp)</span>
                    </p>
                    <p>
                      <a href={`tel:${siteSettings.phones.mobile2.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                        {siteSettings.phones.mobile2}
                      </a>
                    </p>
                    <p>
                      <a href={`tel:${siteSettings.phones.fixed.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                        {siteSettings.phones.fixed}
                      </a>{' '}
                      <span className="text-white/60">(Bureau Fixe)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <a href={`mailto:${siteSettings.email}`} className="hover:text-[#F5D77A]">
                    {siteSettings.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <p>{siteSettings.openingHours[language]}</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={siteSettings.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0A3D1F] border border-[#D4AF37]/50 text-[#F5D77A] hover:bg-[#0F4C26] font-bold py-2.5 px-4 rounded-lg text-xs transition-all"
                >
                  <span>{language === 'fr' ? 'Ouvrir l\'itinéraire Google Maps' : 'Open in Google Maps'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Interactive Map Preview */}
            <div className="bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-md h-56 relative">
              <iframe
                title="Office Location Map"
                src="https://maps.google.com/maps?q=Casablanca+Quartier+Al+Andalous+Morocco&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
