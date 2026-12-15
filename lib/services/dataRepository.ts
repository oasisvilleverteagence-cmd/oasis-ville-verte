/**
 * Decoupled Data Repository Pattern for Oasis Ville Verte Immo
 *
 * Uses PostgresApiDataRepository in the browser (talking to Neon via /api/*),
 * and LocalStorageDataRepository in Node/SSR unit test contexts.
 */

import { Property } from '@/types/property';
import {
  SiteSettings,
  ContactMessage,
  EstimationRequest,
  PropertyInquiry,
} from '@/types/site';
import { SEEDED_PROPERTIES } from '@/lib/data';
import { INITIAL_SITE_SETTINGS } from '@/lib/constants';

export interface IPropertyRepository {
  getAll(): Promise<Property[]>;
  getById(id: string): Promise<Property | null>;
  getByReference(ref: string): Promise<Property | null>;
  create(property: Property): Promise<Property>;
  update(property: Property): Promise<Property>;
  delete(id: string): Promise<boolean>;
}

export interface ILeadRepository {
  getContactMessages(): Promise<ContactMessage[]>;
  saveContactMessage(
    msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
  ): Promise<ContactMessage>;
  getEstimationRequests(): Promise<EstimationRequest[]>;
  saveEstimationRequest(
    est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>
  ): Promise<EstimationRequest>;
  getPropertyInquiries(): Promise<PropertyInquiry[]>;
  savePropertyInquiry(
    inq: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>
  ): Promise<PropertyInquiry>;
  getAllLeads?(): Promise<{
    contactMessages: ContactMessage[];
    estimationRequests: EstimationRequest[];
    propertyInquiries: PropertyInquiry[];
  }>;
}

export interface ISiteSettingsRepository {
  getSettings(): Promise<SiteSettings>;
  updateSettings(settings: SiteSettings): Promise<SiteSettings>;
}

const STORAGE_KEYS = {
  PROPS: 'ovvi_properties_data',
  SETTINGS: 'ovvi_site_settings',
  MESSAGES: 'ovvi_contact_messages',
  ESTIMATIONS: 'ovvi_estimation_requests',
  INQUIRIES: 'ovvi_property_inquiries',
};

export class LocalStorageDataRepository
  implements IPropertyRepository, ILeadRepository, ISiteSettingsRepository {
  async getAll(): Promise<Property[]> {
    if (typeof window === 'undefined') return SEEDED_PROPERTIES;
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PROPS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch { }
    return SEEDED_PROPERTIES;
  }

  async getById(id: string): Promise<Property | null> {
    const all = await this.getAll();
    return all.find((p) => p.id === id) || null;
  }

  async getByReference(ref: string): Promise<Property | null> {
    const all = await this.getAll();
    return (
      all.find((p) => p.reference.toLowerCase() === ref.toLowerCase()) || null
    );
  }

  async create(property: Property): Promise<Property> {
    const all = await this.getAll();
    const updated = [property, ...all];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
      } catch { }
    }
    return property;
  }

  async update(property: Property): Promise<Property> {
    const all = await this.getAll();
    const updated = all.map((p) => (p.id === property.id ? property : p));
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
      } catch { }
    }
    return property;
  }

  async delete(id: string): Promise<boolean> {
    const all = await this.getAll();
    const updated = all.filter((p) => p.id !== id);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
      } catch { }
    }
    return true;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  async saveContactMessage(
    msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
  ): Promise<ContactMessage> {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const all = await this.getContactMessages();
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(
          STORAGE_KEYS.MESSAGES,
          JSON.stringify([newMsg, ...all])
        );
      } catch { }
    }
    return newMsg;
  }

  async getEstimationRequests(): Promise<EstimationRequest[]> {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ESTIMATIONS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  async saveEstimationRequest(
    est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>
  ): Promise<EstimationRequest> {
    const newEst: EstimationRequest = {
      ...est,
      id: `est_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    const all = await this.getEstimationRequests();
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(
          STORAGE_KEYS.ESTIMATIONS,
          JSON.stringify([newEst, ...all])
        );
      } catch { }
    }
    return newEst;
  }

  async getPropertyInquiries(): Promise<PropertyInquiry[]> {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  async savePropertyInquiry(
    inq: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>
  ): Promise<PropertyInquiry> {
    const newInq: PropertyInquiry = {
      ...inq,
      id: `inq_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const all = await this.getPropertyInquiries();
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(
          STORAGE_KEYS.INQUIRIES,
          JSON.stringify([newInq, ...all])
        );
      } catch { }
    }
    return newInq;
  }

  async getSettings(): Promise<SiteSettings> {
    if (typeof window === 'undefined') return INITIAL_SITE_SETTINGS;
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (stored) return JSON.parse(stored);
    } catch { }
    return INITIAL_SITE_SETTINGS;
  }

  async updateSettings(settings: SiteSettings): Promise<SiteSettings> {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      } catch { }
    }
    return settings;
  }
}

export class PostgresApiDataRepository
  implements IPropertyRepository, ILeadRepository, ISiteSettingsRepository {
  async getAll(): Promise<Property[]> {
    const res = await fetch('/api/properties', {
      method: 'GET',
      cache: 'no-store',
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Erreur lors du chargement des biens.');
    }
    return data.properties as Property[];
  }

  async getById(id: string): Promise<Property | null> {
    const res = await fetch(`/api/properties/${encodeURIComponent(id)}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (res.status === 404) return null;
    const data = await res.json();
    if (!res.ok || !data.success) return null;
    return data.property as Property;
  }

  async getByReference(ref: string): Promise<Property | null> {
    return this.getById(ref);
  }

  async create(property: Property): Promise<Property> {
    const res = await fetch('/api/properties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(property),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Erreur lors de l'ajout du bien.");
    }
    return data.property as Property;
  }

  async update(property: Property): Promise<Property> {
    const res = await fetch(`/api/properties/${encodeURIComponent(property.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(property),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Erreur lors de la mise à jour du bien.');
    }
    return data.property as Property;
  }

  async delete(id: string): Promise<boolean> {
    const res = await fetch(`/api/properties/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Erreur lors de la suppression du bien.');
    }
    return true;
  }

  async getAllLeads(): Promise<{
    contactMessages: ContactMessage[];
    estimationRequests: EstimationRequest[];
    propertyInquiries: PropertyInquiry[];
  }> {
    const res = await fetch('/api/leads', {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Impossible de charger les prospects.');
    }
    return {
      contactMessages: data.contactMessages || [],
      estimationRequests: data.estimationRequests || [],
      propertyInquiries: data.propertyInquiries || [],
    };
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    const all = await this.getAllLeads();
    return all.contactMessages;
  }

  async saveContactMessage(
    msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
  ): Promise<ContactMessage> {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leadType: 'contact', ...msg }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Erreur lors de l'envoi du message.");
    }
    return data.lead as ContactMessage;
  }

  async getEstimationRequests(): Promise<EstimationRequest[]> {
    const all = await this.getAllLeads();
    return all.estimationRequests;
  }

  async saveEstimationRequest(
    est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>
  ): Promise<EstimationRequest> {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leadType: 'estimation', ...est }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Erreur lors de l'envoi de l'estimation.");
    }
    return data.lead as EstimationRequest;
  }

  async getPropertyInquiries(): Promise<PropertyInquiry[]> {
    const all = await this.getAllLeads();
    return all.propertyInquiries;
  }

  async savePropertyInquiry(
    inq: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>
  ): Promise<PropertyInquiry> {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leadType: 'inquiry', ...inq }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Erreur lors de la demande de visite.');
    }
    return data.lead as PropertyInquiry;
  }

  async getSettings(): Promise<SiteSettings> {
    const res = await fetch('/api/settings', {
      method: 'GET',
      cache: 'no-store',
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      return INITIAL_SITE_SETTINGS;
    }
    return data.settings as SiteSettings;
  }

  async updateSettings(settings: SiteSettings): Promise<SiteSettings> {
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(settings),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Erreur lors de la mise à jour des paramètres.');
    }
    return data.settings as SiteSettings;
  }
}

export const dataRepository: IPropertyRepository &
  ILeadRepository &
  ISiteSettingsRepository =
  typeof window !== 'undefined'
    ? new PostgresApiDataRepository()
    : new LocalStorageDataRepository();