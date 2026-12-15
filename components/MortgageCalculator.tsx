'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { calculateMortgage } from '@/lib/mortgage';
import { formatMAD } from '@/lib/formatters';
import { Calculator, DollarSign, Clock, Percent, ShieldCheck } from 'lucide-react';

export const MortgageCalculator: React.FC = () => {
  const { language, t } = useApp();

  const [propertyPrice, setPropertyPrice] = useState<number>(5000000); // 5M MAD default
  const [downPayment, setDownPayment] = useState<number>(1000000); // 20% down
  const [durationYears, setDurationYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(4.5);

  const result = calculateMortgage({
    propertyPrice,
    downPayment,
    durationYears,
    annualInterestRate: interestRate,
  });

  return (
    <section className="py-16 md:py-24 bg-[#0A3D1F] text-[#FAF7EF] relative overflow-hidden border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A] mb-2">
            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'fr' ? 'Financement & Mensualités' : 'Mortgage Financing'}</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF] mb-4">
            {t.mortgage.title}
          </h2>
          <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light leading-relaxed">
            {t.sections.mortgageCalcSubtitle}
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#052E16] p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-xl space-y-6">
            {/* Property Price */}
            <div>
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-semibold">
                <label htmlFor="mortgage-price" className="text-[#FAF7EF]/90">{t.mortgage.propertyPrice}</label>
                <span className="font-cinzel text-base font-bold text-[#F5D77A]">
                  {formatMAD(propertyPrice, language)}
                </span>
              </div>
              <input
                id="mortgage-price"
                type="range"
                min={500000}
                max={20000000}
                step={100000}
                value={propertyPrice}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPropertyPrice(val);
                  if (downPayment > val) setDownPayment(Math.round(val * 0.2));
                }}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 mt-1">
                <span>500 000 MAD</span>
                <span>20 000 000 MAD</span>
              </div>
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-semibold">
                <label htmlFor="mortgage-down" className="text-[#FAF7EF]/90">{t.mortgage.downPayment}</label>
                <span className="font-cinzel text-base font-bold text-[#F5D77A]">
                  {formatMAD(downPayment, language)} ({result.downPaymentPercent}%)
                </span>
              </div>
              <input
                id="mortgage-down"
                type="range"
                min={0}
                max={propertyPrice}
                step={50000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 mt-1">
                <span>0 MAD</span>
                <span>{formatMAD(propertyPrice, language)}</span>
              </div>
            </div>

            {/* Duration (Years) Buttons */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#FAF7EF]/90 mb-2">
                {t.mortgage.loanDuration}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 25].map((years) => (
                  <button
                    key={years}
                    type="button"
                    onClick={() => setDurationYears(years)}
                    className={`py-2 text-xs sm:text-sm font-bold rounded-lg border transition-all cursor-pointer ${
                      durationYears === years
                        ? 'bg-[#D4AF37] text-[#052E16] border-[#D4AF37] shadow'
                        : 'bg-[#0A3D1F] text-[#FAF7EF] border-white/10 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {years} {t.mortgage.years}
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-semibold">
                <label htmlFor="mortgage-rate" className="text-[#FAF7EF]/90">{t.mortgage.interestRate}</label>
                <span className="font-mono text-sm font-bold text-[#F5D77A]">{interestRate}%</span>
              </div>
              <input
                id="mortgage-rate"
                type="range"
                min={3.0}
                max={7.5}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 mt-1">
                <span>3.0%</span>
                <span>7.5%</span>
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#052E16] to-[#0A3D1F] p-6 sm:p-8 rounded-2xl border-2 border-[#D4AF37] shadow-2xl flex flex-col justify-between">
            <div>
              <span className="font-cinzel text-xs font-bold tracking-widest text-[#D4AF37] uppercase block mb-1">
                {t.mortgage.monthlyPayment}
              </span>
              <div className="font-cinzel text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] mb-1">
                {formatMAD(result.monthlyPayment, language, { isRent: true, periodText: language === 'fr' ? '/ mois' : '/ month' })}
              </div>
              <p className="text-xs text-[#FAF7EF]/70 mb-6">
                {language === 'fr' ? 'Prêt amortissable à taux fixe sur ' : 'Fixed rate amortizing mortgage for '} {durationYears} {t.mortgage.years}
              </p>

              {/* Breakdown List */}
              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#FAF7EF]/80">{language === 'fr' ? 'Montant emprunté' : 'Loan Principal'}</span>
                  <span className="font-mono font-bold text-white">{formatMAD(result.principalAmount, language)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#FAF7EF]/80">{t.mortgage.totalInterest}</span>
                  <span className="font-mono font-bold text-[#F5D77A]">{formatMAD(result.totalInterest, language)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#FAF7EF]/80">{t.mortgage.totalAmount}</span>
                  <span className="font-mono font-bold text-white">{formatMAD(result.totalPaid, language)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-[11px] text-[#FAF7EF]/60">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{t.mortgage.disclaimer}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
