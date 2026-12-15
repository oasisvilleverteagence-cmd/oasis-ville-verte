import type { Property } from '@/types/property';
import type {
    ContactMessage,
    EstimationRequest,
    PropertyInquiry,
} from '@/types/site';
import {
    propertiesTable,
    contactMessagesTable,
    estimationRequestsTable,
    propertyInquiriesTable,
} from './schema';

type PropertyRow = typeof propertiesTable.$inferSelect;
type ContactRow = typeof contactMessagesTable.$inferSelect;
type EstimationRow = typeof estimationRequestsTable.$inferSelect;
type InquiryRow = typeof propertyInquiriesTable.$inferSelect;

export function mapRowToProperty(row: PropertyRow): Property {
    return {
        id: row.id,
        reference: row.reference,
        title: row.title,
        description: row.description,
        transaction: row.transaction,
        type: row.type,
        price: Number(row.price),
        pricePeriod: row.pricePeriod ?? undefined,
        surface: row.surface,
        landArea: row.landArea ?? undefined,
        bedrooms: row.bedrooms,
        bathrooms: row.bathrooms,
        floors: row.floors ?? undefined,
        yearBuilt: row.yearBuilt ?? undefined,
        neighborhood: row.neighborhood,
        city: row.city,
        address: row.address ?? undefined,
        coordinates: row.coordinates ?? undefined,
        features: Array.isArray(row.features) ? row.features : [],
        photos: Array.isArray(row.photos) ? row.photos : [],
        isExclusive: row.isExclusive,
        isFeatured: row.isFeatured,
        isNew: row.isNew,
        status: row.status,
        virtualTourUrl: row.virtualTourUrl ?? undefined,
        isDemo: row.isDemo,
        createdAt:
            row.createdAt instanceof Date
                ? row.createdAt.toISOString()
                : String(row.createdAt),
    };
}

export function mapRowToContactMessage(row: ContactRow): ContactMessage {
    return {
        id: row.id,
        name: row.name,
        phone: row.phone,
        email: row.email,
        projectType: row.projectType,
        message: row.message,
        propertyReference: row.propertyReference ?? undefined,
        consent: row.consent,
        status: row.status,
        createdAt:
            row.createdAt instanceof Date
                ? row.createdAt.toISOString()
                : String(row.createdAt),
    };
}

export function mapRowToEstimationRequest(row: EstimationRow): EstimationRequest {
    return {
        id: row.id,
        propertyType: row.propertyType,
        transaction: row.transaction,
        surface: row.surface,
        landArea: row.landArea ?? undefined,
        city: row.city,
        neighborhood: row.neighborhood,
        bedrooms: row.bedrooms,
        bathrooms: row.bathrooms,
        condition: row.condition,
        features: Array.isArray(row.features) ? row.features : [],
        ownerName: row.ownerName,
        ownerPhone: row.ownerPhone,
        ownerEmail: row.ownerEmail,
        preferredContactTime: row.preferredContactTime ?? undefined,
        comments: row.comments ?? undefined,
        status: row.status,
        createdAt:
            row.createdAt instanceof Date
                ? row.createdAt.toISOString()
                : String(row.createdAt),
    };
}

export function mapRowToPropertyInquiry(row: InquiryRow): PropertyInquiry {
    return {
        id: row.id,
        propertyId: row.propertyId,
        propertyReference: row.propertyReference,
        propertyTitle: row.propertyTitle,
        name: row.name,
        phone: row.phone,
        email: row.email,
        message: row.message,
        visitRequested: row.visitRequested,
        preferredDate: row.preferredDate ?? undefined,
        status: row.status,
        createdAt:
            row.createdAt instanceof Date
                ? row.createdAt.toISOString()
                : String(row.createdAt),
    };
}