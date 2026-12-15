'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  Upload,
  Link as LinkIcon,
  Sparkles,
  Trash2,
  Star,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Plus,
  AlertCircle,
  X,
  Check,
} from 'lucide-react';
import {
  uploadPropertyImageToImageKit,
  deleteUploadedImageFromImageKit,
  getImageThumbUrl,
  isImageKitCdnUrl,
  MOROCCAN_PROPERTY_IMAGE_PRESETS,
  ImagePreset,
} from '@/lib/imageUtils';

interface PropertyImageManagerProps {
  photos: string[];
  onChange: (newPhotos: string[]) => void;
  maxPhotos?: number;
  propertyType?: string;
  propertyReference?: string;
}

export const PropertyImageManager: React.FC<PropertyImageManagerProps> = ({
  photos,
  onChange,
  maxPhotos = 20,
  propertyReference = 'general',
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [sessionUploadedUrls, setSessionUploadedUrls] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlForm, setShowUrlForm] = useState(false);
  const [showPresetsModal, setShowPresetsModal] = useState(false);
  const [selectedPresetCategory, setSelectedPresetCategory] = useState<string>('all');
  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadError(null);
    try {
      const remainingSlots = maxPhotos - photos.length;
      const filesToProcess = Array.from(files)
        .filter((f) => f.type.startsWith('image/'))
        .slice(0, remainingSlots);

      const uploadedUrls: string[] = [];
      for (let i = 0; i < filesToProcess.length; i++) {
        setUploadProgress(`Envoi ${i + 1} / ${filesToProcess.length}...`);
        const cdnUrl = await uploadPropertyImageToImageKit(filesToProcess[i], propertyReference);
        uploadedUrls.push(cdnUrl);
      }

      if (uploadedUrls.length > 0) {
        setSessionUploadedUrls((prev) => [...prev, ...uploadedUrls]);
        onChange([...photos, ...uploadedUrls]);
      }
    } catch (err) {
      console.error('Error uploading to ImageKit:', err);
      setUploadError(
        err instanceof Error
          ? err.message
          : "Erreur lors de l'envoi des images vers ImageKit."
      );
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (replaceIndex === null) return;
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    setIsUploading(true);
    setUploadError(null);
    setUploadProgress('Remplacement...');
    try {
      const oldUrl = photos[replaceIndex];
      const newCdnUrl = await uploadPropertyImageToImageKit(file, propertyReference);

      const updated = [...photos];
      updated[replaceIndex] = newCdnUrl;
      onChange(updated);

      setSessionUploadedUrls((prev) => [...prev, newCdnUrl]);
      // If old photo was uploaded during this unsaved session, clean it up immediately
      if (oldUrl && sessionUploadedUrls.includes(oldUrl)) {
        deleteUploadedImageFromImageKit(oldUrl).catch(() => { });
      }
      setReplaceIndex(null);
    } catch (err) {
      console.error('Error replacing image:', err);
      setUploadError(
        err instanceof Error ? err.message : "Impossible de remplacer l'image."
      );
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
      if (replaceFileInputRef.current) replaceFileInputRef.current.value = '';
    }
  };

  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    if (photos.length >= maxPhotos) {
      alert(`Limite de ${maxPhotos} photos atteinte.`);
      return;
    }
    onChange([...photos, urlInput.trim()]);
    setUrlInput('');
    setShowUrlForm(false);
  };

  const handlePromptReplaceUrl = (index: number) => {
    const current = photos[index];
    const newUrl = window.prompt('Entrez la nouvelle URL pour remplacer cette photo :', current);
    if (newUrl && newUrl.trim() && newUrl.trim() !== current) {
      const updated = [...photos];
      updated[index] = newUrl.trim();
      onChange(updated);
    }
  };

  const handleSetPrimary = (index: number) => {
    if (index === 0) return;
    const item = photos[index];
    const rest = photos.filter((_, i) => i !== index);
    onChange([item, ...rest]);
  };

  const handleDelete = (index: number) => {
    const targetUrl = photos[index];
    const updated = photos.filter((_, i) => i !== index);
    onChange(updated);

    // If this photo was uploaded in the current modal session (not yet committed to DB), delete from ImageKit right away
    if (targetUrl && sessionUploadedUrls.includes(targetUrl)) {
      deleteUploadedImageFromImageKit(targetUrl).catch(() => { });
      setSessionUploadedUrls((prev) => prev.filter((u) => u !== targetUrl));
    }
  };

  const handleMoveLeft = (index: number) => {
    if (index <= 0) return;
    const updated = [...photos];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    onChange(updated);
  };

  const handleMoveRight = (index: number) => {
    if (index >= photos.length - 1) return;
    const updated = [...photos];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    onChange(updated);
  };

  const handleSelectPreset = (preset: ImagePreset) => {
    if (photos.length >= maxPhotos) {
      alert(`Limite de ${maxPhotos} photos atteinte.`);
      return;
    }
    onChange([...photos, preset.url]);
  };

  const filteredPresets =
    selectedPresetCategory === 'all'
      ? MOROCCAN_PROPERTY_IMAGE_PRESETS
      : MOROCCAN_PROPERTY_IMAGE_PRESETS.filter((p) => p.category === selectedPresetCategory);

  return (
    <div className="space-y-4 pt-2">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp,image/jpg"
        onChange={handleFileUpload}
        className="hidden"
      />
      <input
        ref={replaceFileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/jpg"
        onChange={handleReplaceFile}
        className="hidden"
      />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#052E16]">
              Galerie Photos du Bien
            </span>
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${photos.length === 0
                ? 'bg-amber-100 text-amber-800'
                : 'bg-[#052E16]/10 text-[#052E16]'
                }`}
            >
              {photos.length} / {maxPhotos} photos
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            La 1ère photo sera la <strong className="text-[#052E16]">Photo de Couverture</strong>. Envoi optimisé WebP vers ImageKit CDN.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading || photos.length >= maxPhotos}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#052E16] text-[#F5D77A] text-xs font-semibold hover:bg-[#0A3D1F] transition-all cursor-pointer disabled:opacity-50 shadow-sm"
          >
            {isUploading ? (
              <span className="w-3.5 h-3.5 border-2 border-[#F5D77A] border-t-transparent rounded-full animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{uploadProgress || 'Téléverser'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowUrlForm(!showUrlForm)}
            disabled={isUploading || photos.length >= maxPhotos}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
          >
            <LinkIcon className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Lien URL</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPresetsModal(true)}
            disabled={isUploading || photos.length >= maxPhotos}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7EF] border border-[#D4AF37]/50 text-[#052E16] hover:bg-[#F5D77A]/20 text-xs font-semibold transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Bibliothèque Maroc</span>
          </button>
        </div>
      </div>

      {/* Upload Error Alert */}
      {uploadError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{uploadError}</span>
          </div>
          <button
            type="button"
            onClick={() => setUploadError(null)}
            className="text-red-500 hover:text-red-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* URL Input Form */}
      {showUrlForm && (
        <div className="p-3 bg-[#FAF7EF] rounded-xl border border-[#D4AF37]/40 space-y-2 animate-fade-in">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#052E16]">Ajouter une image via une URL web :</span>
            <button
              type="button"
              onClick={() => setShowUrlForm(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="url"
              placeholder="https://ik.imagekit.io/... ou lien direct vers l'image"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-1 bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-[#052E16]"
            />
            <button
              type="button"
              onClick={handleAddUrl}
              className="px-4 py-2 bg-[#052E16] text-[#F5D77A] text-xs font-bold rounded-lg hover:bg-[#0A3D1F] cursor-pointer"
            >
              Ajouter
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {photos.length === 0 && (
        <div className="p-8 border-2 border-dashed border-slate-300 rounded-2xl text-center space-y-3 bg-[#FAF7EF]/50">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#052E16]/10 flex items-center justify-center text-[#052E16]">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#052E16]">Aucune photo pour le moment</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Ajoutez des photos attrayantes de la villa, de l&apos;appartement ou du terrain pour maximiser les demandes de visite.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-[#052E16] text-[#F5D77A] text-xs font-bold rounded-lg hover:brightness-110 cursor-pointer shadow-sm"
            >
              Téléverser des photos
            </button>
            <button
              type="button"
              onClick={() => setShowPresetsModal(true)}
              className="px-4 py-2 bg-white border border-[#D4AF37] text-[#052E16] text-xs font-bold rounded-lg hover:bg-slate-50 cursor-pointer shadow-sm"
            >
              Choisir depuis la bibliothèque
            </button>
          </div>
        </div>
      )}

      {/* Photos Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {photos.map((url, index) => {
            const isPrimary = index === 0;
            const previewUrl = getImageThumbUrl(url, 400);
            return (
              <div
                key={`${url.slice(0, 40)}-${index}`}
                className={`group relative rounded-xl overflow-hidden border transition-all ${isPrimary
                  ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50 shadow-md bg-white'
                  : 'border-slate-200 bg-slate-50 hover:border-slate-300 shadow-sm'
                  }`}
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <Image
                    src={previewUrl}
                    alt={`Photo ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    unoptimized={url.startsWith('data:') || isImageKitCdnUrl(url)}
                  />

                  {isPrimary ? (
                    <div className="absolute top-2 left-2 z-10 flex items-center gap-1 bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] px-2 py-0.5 rounded-md text-[10px] font-bold shadow">
                      <Star className="w-3 h-3 fill-[#052E16]" />
                      <span>Couverture</span>
                    </div>
                  ) : (
                    <div className="absolute top-2 left-2 z-10 bg-black/60 backdrop-blur-xs text-white px-1.5 py-0.5 rounded text-[10px] font-mono">
                      #{index + 1}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDelete(index)}
                    title="Supprimer cette photo"
                    className="absolute top-2 right-2 z-10 p-1.5 rounded-lg bg-black/60 hover:bg-red-600 text-white backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1">
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => handleMoveLeft(index)}
                        title="Déplacer vers la gauche"
                        className="p-1 rounded bg-black/60 hover:bg-black/90 text-white backdrop-blur-xs cursor-pointer"
                      >
                        <ChevronLeft className="w-3 h-3" />
                      </button>
                    )}
                    {index < photos.length - 1 && (
                      <button
                        type="button"
                        onClick={() => handleMoveRight(index)}
                        title="Déplacer vers la droite"
                        className="p-1 rounded bg-black/60 hover:bg-black/90 text-white backdrop-blur-xs cursor-pointer"
                      >
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-2 bg-white flex flex-col gap-1.5 text-[11px] border-t border-slate-100">
                  <div className="flex items-center justify-between gap-1">
                    {!isPrimary ? (
                      <button
                        type="button"
                        onClick={() => handleSetPrimary(index)}
                        className="flex-1 text-center py-1 px-1.5 rounded bg-slate-100 hover:bg-[#F5D77A]/30 text-slate-700 hover:text-[#052E16] font-semibold text-[10px] transition-colors cursor-pointer"
                      >
                        ⭐ Définir couverture
                      </button>
                    ) : (
                      <span className="text-[10px] text-emerald-800 font-bold px-1 py-0.5">
                        Photo principale
                      </span>
                    )}

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setReplaceIndex(index);
                          replaceFileInputRef.current?.click();
                        }}
                        title="Remplacer par un fichier de l'ordinateur"
                        className="p-1 rounded hover:bg-slate-100 text-slate-600 hover:text-[#052E16] cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePromptReplaceUrl(index)}
                        title="Remplacer par une URL"
                        className="p-1 rounded hover:bg-slate-100 text-slate-600 hover:text-[#052E16] cursor-pointer"
                      >
                        <LinkIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {photos.length < maxPhotos && (
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="aspect-[4/3] rounded-xl border-2 border-dashed border-slate-300 hover:border-[#D4AF37] hover:bg-[#FAF7EF] flex flex-col items-center justify-center gap-1.5 text-slate-500 hover:text-[#052E16] transition-all cursor-pointer p-3 disabled:opacity-50"
            >
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <Plus className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold">+ Ajouter une photo</span>
              <span className="text-[10px] text-slate-400">PC / Téléphone</span>
            </button>
          )}
        </div>
      )}

      {/* MODAL: MOROCCAN LUXURY PRESETS */}
      {showPresetsModal && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto border border-[#D4AF37]/50 shadow-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#B8860B]" />
                  <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
                    Bibliothèque Photos Immobilier Maroc
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  Sélectionnez des photos professionnelles haute résolution pour enrichir la fiche.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPresetsModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              {[
                { id: 'all', label: 'Toutes' },
                { id: 'villa', label: 'Villas Bouskoura' },
                { id: 'apartment', label: 'Appartements & Penthouses' },
                { id: 'land', label: 'Terrains' },
                { id: 'office', label: 'Bureaux' },
                { id: 'interior', label: 'Intérieurs & Salons' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedPresetCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap cursor-pointer transition-colors ${selectedPresetCategory === tab.id
                    ? 'bg-[#052E16] text-[#F5D77A]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 max-h-[50vh] overflow-y-auto pr-1">
              {filteredPresets.map((preset) => {
                const isAlreadyAdded = photos.includes(preset.url);
                return (
                  <div
                    key={preset.id}
                    className="group relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col hover:border-[#D4AF37] transition-all"
                  >
                    <div className="relative aspect-[4/3] w-full bg-slate-100">
                      <Image
                        src={preset.url}
                        alt={preset.label.fr}
                        fill
                        sizes="200px"
                        className="object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      {isAlreadyAdded && (
                        <div className="absolute inset-0 bg-[#052E16]/70 backdrop-blur-xs flex items-center justify-center text-white gap-1 text-xs font-bold">
                          <Check className="w-4 h-4 text-[#F5D77A]" />
                          <span>Déjà ajoutée</span>
                        </div>
                      )}
                    </div>
                    <div className="p-2.5 flex-1 flex flex-col justify-between gap-2 bg-white">
                      <p className="text-[11px] font-medium text-slate-700 line-clamp-2 leading-snug">
                        {preset.label.fr}
                      </p>
                      <button
                        type="button"
                        disabled={isAlreadyAdded || photos.length >= maxPhotos}
                        onClick={() => handleSelectPreset(preset)}
                        className="w-full py-1.5 px-2 rounded-lg text-xs font-bold bg-[#052E16] text-[#F5D77A] hover:bg-[#0A3D1F] disabled:opacity-40 cursor-pointer flex items-center justify-center gap-1 transition-all"
                      >
                        {isAlreadyAdded ? 'Ajoutée' : '+ Utiliser cette photo'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowPresetsModal(false)}
                className="px-5 py-2 bg-[#052E16] text-[#F5D77A] text-xs font-bold rounded-lg cursor-pointer hover:bg-[#0A3D1F]"
              >
                Terminer la sélection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};