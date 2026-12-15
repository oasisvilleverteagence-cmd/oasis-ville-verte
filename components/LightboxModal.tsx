'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getImageFullUrl, getImageThumbUrl, isImageKitCdnUrl } from '@/lib/imageUtils';

interface LightboxModalProps {
  photos: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  initialIndex = 0,
  isOpen,
  onClose,
  title,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [prevInitial, setPrevInitial] = useState(initialIndex);

  // Synchronize state during render without synchronous effect
  if (initialIndex !== prevInitial) {
    setPrevInitial(initialIndex);
    setCurrentIndex(initialIndex);
  }

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || photos.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 select-none animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center justify-between text-white px-2 py-2 border-b border-white/10">
        <div>
          <h4 className="font-serif-luxury text-base md:text-lg font-bold text-[#F5D77A] truncate max-w-md">
            {title}
          </h4>
          <span className="text-xs text-white/70">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-white hover:text-[#D4AF37] transition-colors rounded-full hover:bg-white/10 cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Area with Prev/Next Controls */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <button
          onClick={handlePrev}
          className="absolute left-2 md:left-6 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-[#D4AF37] hover:text-[#052E16] transition-all cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="relative w-full h-full max-h-[75vh] flex items-center justify-center">
          <Image
            src={getImageFullUrl(photos[currentIndex] || photos[0], 1600)}
            alt={`${title} - Photo ${currentIndex + 1}`}
            fill
            className="object-contain"
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            unoptimized={(photos[currentIndex] || photos[0]).startsWith('data:') || isImageKitCdnUrl(photos[currentIndex] || photos[0])}
          />
        </div>

        <button
          onClick={handleNext}
          className="absolute right-2 md:right-6 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-[#D4AF37] hover:text-[#052E16] transition-all cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Thumbnails Strip */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
        {photos.map((photo, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`relative w-16 h-12 rounded overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${idx === currentIndex ? 'border-[#F5D77A] scale-105' : 'border-transparent opacity-50 hover:opacity-100'
              }`}
          >
            <Image
              src={getImageThumbUrl(photo, 200)}
              alt=""
              fill
              loading="lazy"
              sizes="64px"
              className="object-cover"
              referrerPolicy="no-referrer"
              unoptimized={photo.startsWith('data:') || isImageKitCdnUrl(photo)}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
