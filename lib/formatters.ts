import { Language } from '@/types/site';

/**
 * Format prices in MAD (Moroccan Dirham) according to locale:
 * French: "2 450 000 MAD"
 * English: "2,450,000 MAD"
 */
export function formatMAD(
  amount: number,
  locale: Language = 'fr',
  options?: { isRent?: boolean; periodText?: string }
): string {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return 'Prix sur demande';
  }

  const rounded = Math.round(amount);

  let formattedNumber = '';
  if (locale === 'fr') {
    // French format uses space as thousands separator
    formattedNumber = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  } else {
    // English format uses comma
    formattedNumber = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  const madSuffix = 'MAD';
  const base = `${formattedNumber} ${madSuffix}`;

  if (options?.isRent) {
    const period = options.periodText || (locale === 'fr' ? '/ mois' : '/ month');
    return `${base} ${period}`;
  }

  return base;
}

/**
 * Format surface area in square meters (m²)
 */
export function formatSurface(surface: number, locale: Language = 'fr'): string {
  if (!surface) return '';
  const num = Math.round(surface);
  const sep = locale === 'fr' ? ' ' : ',';
  const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return `${formatted} m²`;
}

/**
 * Format localized dates
 */
export function formatDate(dateString: string, locale: Language = 'fr'): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateString;
  }
}
