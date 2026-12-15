'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Shield } from 'lucide-react';

interface LegalViewProps {
  type: 'legal' | 'privacy';
}

export const LegalView: React.FC<LegalViewProps> = ({ type }) => {
  const { language, siteSettings } = useApp();

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 shadow-lg space-y-8">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-full bg-[#052E16] text-[#D4AF37] flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
                {type === 'legal'
                  ? language === 'fr'
                    ? 'Mentions Légales'
                    : 'Legal Notice'
                  : language === 'fr'
                  ? 'Politique de Confidentialité & Protection des Données'
                  : 'Privacy Policy & Data Protection'}
              </h1>
              <p className="text-xs text-slate-500">
                Oasis Ville Verte Immo · Bouskoura / Casablanca · 2026
              </p>
            </div>
          </div>

          {type === 'legal' ? (
            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  1. Identification de l&apos;Agence
                </h2>
                <p>
                  <strong>Dénomination :</strong> Oasis Ville Verte Immo<br />
                  <strong>Siège social :</strong> {siteSettings.address.fullFormatted}<br />
                  <strong>Téléphones :</strong> {siteSettings.phones.mobile1} / {siteSettings.phones.fixed}<br />
                  <strong>Email :</strong> {siteSettings.email}<br />
                  <strong>Activité :</strong> Agence immobilière, transaction sur immeubles et fonds de commerce, conseil en investissement immobilier et gestion de patrimoine.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  2. Propriété Intellectuelle & Marque
                </h2>
                <p>
                  L&apos;ensemble des contenus (logo Oasis Ville Verte Immo, textes, photographies, éléments graphiques, chartes de couleurs et code source) est la propriété exclusive de l&apos;agence ou fait l&apos;objet d&apos;une licence d&apos;utilisation légale. Toute reproduction, même partielle, sans autorisation préalable écrite est strictement interdite.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  3. Nature des Informations Immobilières
                </h2>
                <p>
                  Les descriptifs, photographies, plans et surfaces mentionnés sur ce site sont fournis à titre indicatif et promotionnel. Les prix s&apos;entendent en Dirhams Marocains (MAD) nets ou charges comprises selon les mentions contractuelles. Les engagements définitifs sont subordonnés à la signature d&apos;un avant-contrat ou d&apos;un acte authentique notarié.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  1. Collecte et Traitement des Données Personnelles
                </h2>
                <p>
                  Conformément aux dispositions de la loi marocaine n° 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel, les informations recueillies via nos formulaires de contact, d&apos;estimation et de demande de visite sont réservées à l&apos;usage strict de l&apos;agence Oasis Ville Verte Immo.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  2. Finalité des Traitements
                </h2>
                <p>
                  Vos coordonnées sont utilisées exclusivement pour :
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Répondre à vos demandes d&apos;information et organiser des visites privées.</li>
                  <li>Établir des avis de valeur et études comparatives de marché.</li>
                  <li>Vous transmettre, avec votre accord, des opportunités immobilières ciblées à Bouskoura et Casablanca.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  3. Vos Droits
                </h2>
                <p>
                  Vous disposez d&apos;un droit d&apos;accès, de rectification et d&apos;opposition sur les données vous concernant. Pour exercer ce droit, il vous suffit d&apos;adresser un email à : <strong>{siteSettings.email}</strong>.
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
