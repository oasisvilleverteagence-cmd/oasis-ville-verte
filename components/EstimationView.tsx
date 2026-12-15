'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { validateMoroccanPhone, validateEmail, sanitizeText } from '@/lib/validation';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import { Building2, CheckCircle2, ChevronRight, ChevronLeft, Send, AlertCircle, Sparkles } from 'lucide-react';

export const EstimationView: React.FC = () => {
  const { language, t, addEstimationRequest } = useApp();

  const [step, setStep] = useState<number>(1);
  const [propertyType, setPropertyType] = useState<'villa' | 'apartment' | 'land' | 'commercial'>('villa');
  const [transaction, setTransaction] = useState<'sale' | 'rent'>('sale');
  const [surface, setSurface] = useState<number | ''>(250);
  const [landArea, setLandArea] = useState<number | ''>('');
  const [city, setCity] = useState<string>('Bouskoura');
  const [neighborhood, setNeighborhood] = useState<string>('Bouskoura Ville Verte');
  const [bedrooms, setBedrooms] = useState<number>(4);
  const [bathrooms, setBathrooms] = useState<number>(3);
  const [condition, setCondition] = useState<'new' | 'excellent' | 'good' | 'to_refresh'>('excellent');
  const [features, setFeatures] = useState<string[]>(['Piscine', 'Jardin']);

  const availableQuartiers = getQuartiersForCity(city);

  // Step 3 Owner info
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [comments, setComments] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const availableFeatures = ['Piscine', 'Jardin', 'Garage', 'Ascenseur', 'Terrasse', 'Vue dégagée / Golf', 'Sécurité 24/7', 'Climatisation'];

  const toggleFeature = (feat: string) => {
    setFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]));
  };

  const handleNextStep = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!surface || Number(surface) <= 0) {
        setErrorMsg(language === 'fr' ? 'Veuillez indiquer une superficie valide.' : 'Please enter a valid surface.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setErrorMsg(null);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!ownerName.trim()) {
      setErrorMsg(language === 'fr' ? 'Veuillez saisir votre nom.' : 'Please enter your name.');
      return;
    }

    const phoneVal = validateMoroccanPhone(ownerPhone);
    if (!phoneVal.isValid) {
      setErrorMsg(
        phoneVal.error ||
        (language === 'fr' ? 'Numéro de téléphone marocain invalide.' : 'Invalid Moroccan phone number.')
      );
      return;
    }

    if (!validateEmail(ownerEmail)) {
      setErrorMsg(language === 'fr' ? 'Adresse email invalide.' : 'Invalid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await addEstimationRequest({
        propertyType,
        transaction,
        surface: Number(surface) || 0,
        landArea: landArea !== '' ? Number(landArea) : undefined,
        city,
        neighborhood,
        bedrooms,
        bathrooms,
        condition,
        features,
        ownerName: sanitizeText(ownerName),
        ownerPhone: phoneVal.formatted || ownerPhone,
        ownerEmail: sanitizeText(ownerEmail),
        comments: sanitizeText(comments),
      });

      setIsSuccess(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : language === 'fr'
            ? "Erreur lors de l'enregistrement de la demande."
            : 'Error submitting estimation request.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'fr' ? 'Estimation Confidentielle' : 'Confidential Appraisal'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-3">
            {t.estimation.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            {t.estimation.subtitle}
          </p>
        </div>

        {/* Multi-step Container */}
        <div className="bg-white rounded-3xl border border-[#D4AF37]/40 shadow-xl overflow-hidden p-6 sm:p-10">
          {/* Steps Progress Header */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === stepNumber
                    ? 'bg-[#052E16] text-[#F5D77A] ring-4 ring-[#D4AF37]/30'
                    : step > stepNumber
                      ? 'bg-[#D4AF37] text-[#052E16]'
                      : 'bg-slate-100 text-slate-400'
                    }`}
                >
                  {stepNumber}
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-slate-700">
                  {stepNumber === 1
                    ? t.estimation.step1Title
                    : stepNumber === 2
                      ? t.estimation.step2Title
                      : t.estimation.step3Title}
                </span>
              </div>
            ))}
          </div>

          {isSuccess ? (
            <div className="p-8 text-center space-y-4 animate-fade-in">
              <CheckCircle2 className="w-16 h-16 text-[#0A3D1F] mx-auto" />
              <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                {language === 'fr' ? 'Demande reçue avec succès !' : 'Request Received Successfully!'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-lg mx-auto">
                {t.estimation.successMessage}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] font-bold text-xs shadow hover:bg-[#0A3D1F]"
              >
                {language === 'fr' ? 'Estimer un autre bien' : 'Estimate Another Property'}
              </button>
            </div>
          ) : (
            <div>
              {errorMsg && (
                <div className="mb-6 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step 1: Property Type & Geometry */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {language === 'fr' ? 'Projet de transaction' : 'Transaction Target'}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setTransaction('sale')}
                        className={`py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${transaction === 'sale'
                          ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                      >
                        {language === 'fr' ? 'Je souhaite VENDRE' : 'I want to SELL'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTransaction('rent')}
                        className={`py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${transaction === 'rent'
                          ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                      >
                        {language === 'fr' ? 'Je souhaite LOUER' : 'I want to RENT OUT'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {t.estimation.stepPropertyType}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(['villa', 'apartment', 'land', 'commercial'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPropertyType(type)}
                          className={`py-3 rounded-xl text-xs font-bold border capitalize transition-all cursor-pointer ${propertyType === type
                            ? 'bg-[#0A3D1F] text-[#F5D77A] border-[#D4AF37]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                        >
                          {type === 'villa'
                            ? t.hero.villas
                            : type === 'apartment'
                              ? t.hero.apartments
                              : type === 'land'
                                ? t.hero.land
                                : t.hero.offices}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="est-surface" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepSurface} *
                      </label>
                      <input
                        id="est-surface"
                        type="number"
                        value={surface}
                        onChange={(e) => setSurface(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      />
                    </div>

                    {propertyType === 'villa' && (
                      <div>
                        <label htmlFor="est-land" className="block text-xs font-bold text-slate-700 mb-1">
                          {language === 'fr' ? 'Superficie du terrain (m²)' : 'Land Plot Area (m²)'}
                        </label>
                        <input
                          id="est-land"
                          type="number"
                          placeholder="ex: 600"
                          value={landArea}
                          onChange={(e) => setLandArea(e.target.value === '' ? '' : Number(e.target.value))}
                          className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="est-city" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepCity} *
                      </label>
                      <select
                        id="est-city"
                        value={city}
                        onChange={(e) => {
                          const newCity = e.target.value;
                          setCity(newCity);
                          const quartiers = getQuartiersForCity(newCity);
                          if (quartiers.length > 0) {
                            setNeighborhood(quartiers[0]);
                          }
                        }}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {MOROCCO_CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="est-neighborhood" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepNeighborhood} *
                      </label>
                      <select
                        id="est-neighborhood"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {availableQuartiers.map((q) => (
                          <option key={q} value={q}>{q}</option>
                        ))}
                        <option value="Autre secteur">{language === 'fr' ? 'Autre secteur / Adresse spécifique' : 'Other district / specific address'}</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Features & Quality */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="est-bedrooms" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepBedrooms}
                      </label>
                      <select
                        id="est-bedrooms"
                        value={bedrooms}
                        onChange={(e) => setBedrooms(Number(e.target.value))}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="est-bathrooms" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepBathrooms}
                      </label>
                      <select
                        id="est-bathrooms"
                        value={bathrooms}
                        onChange={(e) => setBathrooms(Number(e.target.value))}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {t.estimation.stepCondition}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(['new', 'excellent', 'good', 'to_refresh'] as const).map((cond) => (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => setCondition(cond)}
                          className={`p-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${condition === cond
                            ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                        >
                          {cond === 'new'
                            ? t.estimation.conditionNew
                            : cond === 'excellent'
                              ? t.estimation.conditionExcellent
                              : cond === 'good'
                                ? t.estimation.conditionGood
                                : t.estimation.conditionRefresh}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {language === 'fr' ? 'Équipements remarquables' : 'Key Amenities'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {availableFeatures.map((feat) => {
                        const isChecked = features.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleFeature(feat)}
                            className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${isChecked
                              ? 'bg-[#0A3D1F] text-[#FAF7EF] border-[#D4AF37]'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                          >
                            {feat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Owner Details */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="owner-name" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepOwnerName} *
                      </label>
                      <input
                        id="owner-name"
                        type="text"
                        required
                        placeholder="M. / Mme Nom & Prénom"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="owner-phone" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepOwnerPhone} *
                      </label>
                      <input
                        id="owner-phone"
                        type="tel"
                        required
                        placeholder="+212 6 XX XX XX XX"
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value)}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="owner-email" className="block text-xs font-bold text-slate-700 mb-1">
                      {t.estimation.stepOwnerEmail} *
                    </label>
                    <input
                      id="owner-email"
                      type="email"
                      required
                      placeholder="votre.email@domaine.com"
                      value={ownerEmail}
                      onChange={(e) => setOwnerEmail(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="est-comments" className="block text-xs font-bold text-slate-700 mb-1">
                      {t.estimation.stepComments}
                    </label>
                    <textarea
                      id="est-comments"
                      rows={3}
                      placeholder={language === 'fr' ? 'Orientation, vue sur golf, rénovations récentes...' : 'Orientation, golf view, recent upgrades...'}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 leading-tight">
                    {language === 'fr'
                      ? 'Vos données restent strictement confidentielles et ne seront jamais partagées.'
                      : 'Your property data remains strictly confidential and will never be shared.'}
                  </p>
                </form>
              )}

              {/* Steps Controls (Prev / Next / Submit) */}
              <div className="flex items-center justify-between pt-8 mt-6 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{t.estimation.previous}</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold hover:bg-[#0A3D1F] transition-all cursor-pointer"
                  >
                    <span>{t.estimation.next}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="flex items-center gap-1.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] text-xs sm:text-sm font-bold shadow-lg hover:brightness-110 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.estimation.submitEstimation}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
