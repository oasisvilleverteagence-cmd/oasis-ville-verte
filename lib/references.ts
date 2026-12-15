import { PropertyType } from '@/types/property';

// Mapping of property types to single-letter codes
export const PROPERTY_TYPE_CODES: Record<PropertyType, string> = {
  villa: 'V',
  apartment: 'A',
  land: 'T', // T for Terrain
  office: 'B', // B for Bureau
  commercial: 'C', // C for Commerce / Local Commercial
};

export const PROPERTY_TYPE_DEFAULT_START: Record<PropertyType, number> = {
  villa: 101,
  apartment: 201,
  land: 301,
  office: 401,
  commercial: 501,
};

export interface PropertyReferenceSource {
  id?: string;
  reference?: string;
  type?: PropertyType | string;
}

/**
 * Extracts type code and numeric sequence from an OVVI reference string.
 * Supports patterns like OVVI-V117, OVVI-A201, OVVI-T301, OVVI-B401
 */
export function parseReference(reference: string): { prefix: string; typeCode: string; number: number } | null {
  if (!reference) return null;
  const match = reference.trim().toUpperCase().match(/^(OVVI)-([A-Z])([0-9]+)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    typeCode: match[2],
    number: parseInt(match[3], 10),
  };
}

/**
 * Generates next sequential smart reference for a property type.
 * Example: Villa -> OVVI-V117 if OVVI-V116 exists, or OVVI-V101 by default.
 */
export function generateSmartReference(
  type: PropertyType,
  existingProperties: PropertyReferenceSource[] = []
): string {
  const code = PROPERTY_TYPE_CODES[type] || 'V';
  const defaultStart = PROPERTY_TYPE_DEFAULT_START[type] || 101;

  // Find all existing numbers for this type code
  const existingNumbers: number[] = [];

  for (const prop of existingProperties) {
    if (!prop.reference) continue;
    const parsed = parseReference(prop.reference);
    if (parsed && parsed.typeCode === code) {
      existingNumbers.push(parsed.number);
    }
  }

  if (existingNumbers.length === 0) {
    return `OVVI-${code}${defaultStart}`;
  }

  const highestNumber = Math.max(...existingNumbers);
  const nextNumber = highestNumber + 1;
  return `OVVI-${code}${nextNumber}`;
}

/**
 * Checks if a reference is already used by another property (excluding self)
 */
export function isReferenceDuplicate(
  reference: string,
  currentPropertyId: string | undefined,
  existingProperties: PropertyReferenceSource[]
): boolean {
  if (!reference) return false;
  const normalized = reference.trim().toUpperCase();
  return existingProperties.some(
    (p) => p.reference?.trim().toUpperCase() === normalized && p.id !== currentPropertyId
  );
}

/**
 * Validates reference format (must start with OVVI-, at least 4 characters, uppercase alphanumeric)
 */
export function isValidReference(reference: string): boolean {
  if (!reference) return false;
  const normalized = reference.trim().toUpperCase();
  return /^OVVI-[A-Z0-9\-_]+$/.test(normalized);
}

/**
 * Given an existing reference and a new property type, transforms the prefix cleanly
 * e.g. OVVI-V117 -> OVVI-A117 if changed to apartment, or regenerates if invalid.
 */
export function adaptReferenceToType(
  currentReference: string,
  newType: PropertyType,
  existingProperties: PropertyReferenceSource[] = []
): string {
  const newCode = PROPERTY_TYPE_CODES[newType] || 'V';
  const parsed = parseReference(currentReference);

  if (parsed) {
    // Check if keeping the same number would clash with another property
    const proposed = `OVVI-${newCode}${parsed.number}`;
    const duplicate = isReferenceDuplicate(proposed, undefined, existingProperties);
    if (!duplicate) {
      return proposed;
    }
  }

  // Fallback to next sequential for that category
  return generateSmartReference(newType, existingProperties);
}
