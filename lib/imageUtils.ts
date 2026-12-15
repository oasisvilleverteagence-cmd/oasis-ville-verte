/**
 * Image Utilities for Oasis Ville Verte Immo Admin & Client
 * Compresses images to WebP in-browser, uploads directly to ImageKit.io CDN,
 * and formats responsive ImageKit transformation URLs.
 */

export interface ImagePreset {
  id: string;
  category: 'villa' | 'apartment' | 'land' | 'office' | 'interior';
  label: { fr: string; en: string };
  url: string;
}

export const MOROCCAN_PROPERTY_IMAGE_PRESETS: ImagePreset[] = [
  // Villas
  {
    id: 'preset-villa-1',
    category: 'villa',
    label: { fr: 'Villa Moderne avec Piscine & Palmiers (Bouskoura)', en: 'Modern Pool Villa with Palms (Bouskoura)' },
    url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-villa-2',
    category: 'villa',
    label: { fr: 'Villa Contemporaine Façade Blanche & Baies Vitrées', en: 'Contemporary White Facade Villa' },
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-villa-3',
    category: 'villa',
    label: { fr: 'Villa Californie / Bouskoura avec Grand Jardin Gazonné', en: 'Californie / Bouskoura Villa with Manicured Lawn' },
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-villa-4',
    category: 'villa',
    label: { fr: 'Terrasse Extérieure & Espace Lounge Soirée', en: 'Outdoor Terrace & Evening Lounge Area' },
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },

  // Apartments
  {
    id: 'preset-apt-1',
    category: 'apartment',
    label: { fr: 'Grand Salon Lumineux Appartement Casablanca Finance City', en: 'Bright Living Room, Casablanca Finance City' },
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-apt-2',
    category: 'apartment',
    label: { fr: 'Penthouse Moderne avec Grande Terrasse & Baies Vitrées', en: 'Modern Penthouse with Large Terrace' },
    url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-apt-3',
    category: 'apartment',
    label: { fr: 'Immeuble Résidentiel Contemporain Haut Standing', en: 'Contemporary High-End Residential Building' },
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
  },

  // Terrains
  {
    id: 'preset-land-1',
    category: 'land',
    label: { fr: 'Terrain Résidentiel Boisé Bouskoura Ville Verte', en: 'Wooded Residential Plot Bouskoura Green City' },
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-land-2',
    category: 'land',
    label: { fr: 'Parcelle Constructible Panoramique Proche Golf', en: 'Buildable Panoramic Parcel Near Golf Course' },
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
  },

  // Bureaux / Commerces
  {
    id: 'preset-office-1',
    category: 'office',
    label: { fr: 'Plateau de Bureaux Crystal Office Bouskoura', en: 'Office Floor Crystal Office Bouskoura' },
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-office-2',
    category: 'office',
    label: { fr: 'Bureaux Contemporains & Salle de Réunion Design', en: 'Contemporary Offices & Executive Meeting Room' },
    url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
  },

  // Interiors
  {
    id: 'preset-int-1',
    category: 'interior',
    label: { fr: 'Cuisine Américaine Marbre & Ébénisterie de Luxe', en: 'Marble & Wood Luxury Open Kitchen' },
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-int-2',
    category: 'interior',
    label: { fr: 'Suite Parentale Spacieuse avec Dressing', en: 'Master Suite with Walk-in Closet' },
    url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preset-int-3',
    category: 'interior',
    label: { fr: 'Salle de Bain Marbre Italien avec Baignoire Îlot', en: 'Italian Marble Bathroom with Freestanding Tub' },
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  },
];

export function isImageKitCdnUrl(url: string): boolean {
  return Boolean(url && url.includes('ik.imagekit.io/'));
}

function applyImageKitTransform(url: string, transform: string): string {
  if (!url || url.startsWith('data:') || url.startsWith('/')) return url;
  if (!isImageKitCdnUrl(url)) return url;

  const [base, existingQuery] = url.split('?');
  if (!existingQuery) {
    return `${base}?tr=${transform}`;
  }
  const params = existingQuery
    .split('&')
    .filter((part) => !part.startsWith('tr='));
  params.push(`tr=${transform}`);
  return `${base}?${params.join('&')}`;
}

export function getImageThumbUrl(url: string, width = 600): string {
  return applyImageKitTransform(url, `w-${width},f-auto,q-80`);
}

export function getImageFullUrl(url: string, width = 1600): string {
  return applyImageKitTransform(url, `w-${width},f-auto,q-85`);
}

/**
 * Compresses an image file client-side using HTML5 Canvas into a WebP (or JPEG) Blob.
 */
export function compressImageToBlob(
  file: File,
  maxWidth = 1600,
  maxHeight = 1200,
  quality = 0.85
): Promise<{ blob: Blob; ext: 'webp' | 'jpg' }> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.FileReader) {
      reject(new Error('FileReader not available'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (event) => {
      const img = document.createElement('img');
      img.onerror = () => reject(new Error('Failed to parse image data'));
      img.onload = () => {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ blob: file, ext: 'jpg' });
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (webpBlob) => {
            if (webpBlob && webpBlob.type === 'image/webp') {
              resolve({ blob: webpBlob, ext: 'webp' });
              return;
            }
            canvas.toBlob(
              (jpegBlob) => {
                if (jpegBlob) {
                  resolve({ blob: jpegBlob, ext: 'jpg' });
                } else {
                  reject(new Error('Failed to compress image'));
                }
              },
              'image/jpeg',
              quality
            );
          },
          'image/webp',
          quality
        );
      };

      img.src = event.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Legacy DataURL helper preserved for compatibility
 */
export function compressImageFile(
  file: File,
  maxWidth = 1600,
  maxHeight = 1000,
  quality = 0.82
): Promise<string> {
  return compressImageToBlob(file, maxWidth, maxHeight, quality).then(
    ({ blob }) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error('Failed to convert blob to DataURL'));
        reader.readAsDataURL(blob);
      })
  );
}

/**
 * Compresses an image in-browser to WebP and uploads it directly to ImageKit.io CDN.
 */
export async function uploadPropertyImageToImageKit(
  file: File,
  propertyRef = 'general'
): Promise<string> {
  const { blob, ext } = await compressImageToBlob(file, 1600, 1200, 0.85);

  // Request a single-use signature from our admin-protected endpoint
  const authRes = await fetch('/api/uploads/auth', {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store',
  });
  const authData = await authRes.json();

  if (!authRes.ok || !authData.success) {
    throw new Error(authData.error || "Impossible d'obtenir l'autorisation d'envoi ImageKit.");
  }

  const safeRef = (propertyRef || 'general').replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase() || 'GENERAL';
  const uniqueId =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  const fileName = `${safeRef.toLowerCase()}-${Date.now()}-${uniqueId}.${ext}`;

  const formData = new FormData();
  formData.append('file', blob, fileName);
  formData.append('fileName', fileName);
  formData.append('publicKey', authData.publicKey);
  formData.append('signature', authData.signature);
  formData.append('expire', String(authData.expire));
  formData.append('token', authData.token);
  formData.append('folder', `/oasis-ville-verte/properties/${safeRef}`);
  formData.append('useUniqueFileName', 'false');

  const uploadRes = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    body: formData,
  });

  const uploadJson = await uploadRes.json();
  if (!uploadRes.ok || !uploadJson.url) {
    throw new Error(uploadJson.message || "Échec de l'envoi vers ImageKit.");
  }

  return uploadJson.url as string;
}

export async function deleteUploadedImageFromImageKit(url: string): Promise<void> {
  if (!isImageKitCdnUrl(url)) return;
  await fetch('/api/uploads', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ url }),
  });
}