'use client';

import React from 'react';

interface GoldWaveDividerProps {
  className?: string;
  inverted?: boolean;
}

export const GoldWaveDivider: React.FC<GoldWaveDividerProps> = ({ className = '', inverted = false }) => {
  return (
    <div className={`w-full overflow-hidden leading-none select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        className={`w-full h-8 md:h-12 block ${inverted ? 'rotate-180' : ''}`}
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="goldWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" stopOpacity="0.2" />
            <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F5D77A" stopOpacity="1" />
            <stop offset="75%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="goldWaveGradientSubtle" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* Subtle background secondary wave */}
        <path
          d="M0,24 C240,40 480,8 720,24 C960,40 1200,8 1440,24"
          stroke="url(#goldWaveGradientSubtle)"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Primary crest wave matching the Oasis logo curvature */}
        <path
          d="M0,32 C280,12 560,44 840,16 C1120,-4 1320,38 1440,28"
          stroke="url(#goldWaveGradient)"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
};
