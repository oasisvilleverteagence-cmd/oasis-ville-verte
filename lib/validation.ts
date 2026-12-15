/**
 * Strict validation and formatting for Moroccan phone numbers and real estate inquiries.
 * Supported formats:
 * - Mobile: +212 6 XX XX XX XX or 06 XX XX XX XX
 * - Mobile: +212 7 XX XX XX XX or 07 XX XX XX XX
 * - Fixed:  +212 5 XX XX XX XX or 05 XX XX XX XX
 */
export function validateMoroccanPhone(phoneInput: string): {
  isValid: boolean;
  normalized?: string;
  formatted?: string;
  error?: string;
} {
  if (!phoneInput || typeof phoneInput !== 'string') {
    return { isValid: false, error: 'Numéro de téléphone requis' };
  }

  // Strip whitespaces, dots, hyphens, and parentheses
  const cleaned = phoneInput.replace(/[\s\.\-\(\)]/g, '');

  // Check empty
  if (cleaned.length === 0) {
    return { isValid: false, error: 'Numéro de téléphone requis' };
  }

  let standardDigits = '';

  if (cleaned.startsWith('+212')) {
    standardDigits = cleaned.slice(4);
  } else if (cleaned.startsWith('00212')) {
    standardDigits = cleaned.slice(5);
  } else if (cleaned.startsWith('212') && cleaned.length === 12) {
    standardDigits = cleaned.slice(3);
  } else if (cleaned.startsWith('0') && cleaned.length === 10) {
    standardDigits = cleaned.slice(1);
  } else if ((cleaned.startsWith('6') || cleaned.startsWith('7') || cleaned.startsWith('5')) && cleaned.length === 9) {
    standardDigits = cleaned;
  } else {
    return {
      isValid: false,
      error: 'Format invalide. Utilisez un format marocain (+212 6/7/5... ou 06/07/05...)',
    };
  }

  // Must be exactly 9 digits and start with 5, 6, or 7
  if (!/^[567]\d{8}$/.test(standardDigits)) {
    return {
      isValid: false,
      error: 'Numéro marocain invalide (doit contenir 9 chiffres après l\'indicatif et commencer par 5, 6 ou 7)',
    };
  }

  const prefix = standardDigits.charAt(0);
  const part1 = standardDigits.slice(1, 3);
  const part2 = standardDigits.slice(3, 5);
  const part3 = standardDigits.slice(5, 7);
  const part4 = standardDigits.slice(7, 9);

  const formatted = `+212 ${prefix} ${part1} ${part2} ${part3} ${part4}`;
  const normalized = `+212${standardDigits}`;

  return {
    isValid: true,
    normalized,
    formatted,
  };
}

export function validateEmail(emailInput: string): boolean {
  if (!emailInput || typeof emailInput !== 'string') return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(emailInput.trim());
}

export function sanitizeText(text: string): string {
  if (!text) return '';
  return text.trim().replace(/[<>]/g, '');
}
