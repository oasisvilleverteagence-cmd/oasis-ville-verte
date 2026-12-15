'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Language,
  SiteSettings,
  ContactMessage,
  EstimationRequest,
  PropertyInquiry,
} from '@/types/site';
import { Property } from '@/types/property';
import { INITIAL_SITE_SETTINGS } from '@/lib/constants';
import { SEEDED_PROPERTIES } from '@/lib/data';
import { translations, Translations } from '@/lib/i18n';
import { dataRepository } from '@/lib/services/dataRepository';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  properties: Property[];
  isLoadingProperties: boolean;
  refreshProperties: () => Promise<void>;
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: SiteSettings) => Promise<void>;
  addProperty: (property: Property) => Promise<void>;
  updateProperty: (property: Property) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  favourites: string[];
  toggleFavourite: (id: string) => void;
  isFavourite: (id: string) => boolean;
  comparedPropertyIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  contactMessages: ContactMessage[];
  addContactMessage: (
    msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
  ) => Promise<void>;
  estimationRequests: EstimationRequest[];
  addEstimationRequest: (
    est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>
  ) => Promise<void>;
  propertyInquiries: PropertyInquiry[];
  addPropertyInquiry: (
    inquiry: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>
  ) => Promise<void>;
  refreshLeads: () => Promise<void>;
  activeView: string;
  setActiveView: (view: string) => void;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
  cookieConsent: boolean | null;
  setCookieConsent: (consent: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const VISITOR_STORAGE_KEYS = {
  LANG: 'ovvi_language_pref',
  FAV: 'ovvi_favourites_list',
  COMPARE: 'ovvi_compared_list',
  COOKIE: 'ovvi_cookie_consent',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>('fr');
  const [properties, setProperties] = useState<Property[]>(SEEDED_PROPERTIES);
  const [isLoadingProperties, setIsLoadingProperties] = useState<boolean>(true);
  const [siteSettings, setSiteSettings] =
    useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [comparedPropertyIds, setComparedPropertyIds] = useState<string[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [estimationRequests, setEstimationRequests] = useState<
    EstimationRequest[]
  >([]);
  const [propertyInquiries, setPropertyInquiries] = useState<PropertyInquiry[]>(
    []
  );
  const [activeView, setActiveView] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [cookieConsent, setCookieConsentState] = useState<boolean | null>(null);

  const refreshProperties = useCallback(async () => {
    try {
      const dbProps = await dataRepository.getAll();
      setProperties(dbProps);
    } catch (err) {
      console.error('Failed to load properties from API:', err);
    } finally {
      setIsLoadingProperties(false);
    }
  }, []);

  const refreshLeads = useCallback(async () => {
    try {
      if (dataRepository.getAllLeads) {
        const leads = await dataRepository.getAllLeads();
        setContactMessages(leads.contactMessages);
        setEstimationRequests(leads.estimationRequests);
        setPropertyInquiries(leads.propertyInquiries);
      }
    } catch (err) {
      console.error('Failed to load leads:', err);
    }
  }, []);

  useEffect(() => {
    let active = true;

    // 1. Load visitor-only preferences asynchronously after mount
    const timer = setTimeout(() => {
      try {
        const savedLang = localStorage.getItem(
          VISITOR_STORAGE_KEYS.LANG
        ) as Language;
        if (savedLang === 'fr' || savedLang === 'en') {
          setLanguageState(savedLang);
        }

        const savedFavs = localStorage.getItem(VISITOR_STORAGE_KEYS.FAV);
        if (savedFavs) setFavourites(JSON.parse(savedFavs));

        const savedCompare = localStorage.getItem(VISITOR_STORAGE_KEYS.COMPARE);
        if (savedCompare) setComparedPropertyIds(JSON.parse(savedCompare));

        const savedCookie = localStorage.getItem(VISITOR_STORAGE_KEYS.COOKIE);
        if (savedCookie !== null) {
          setCookieConsentState(savedCookie === 'true');
        }
      } catch { }
    }, 0);

    // 2. Load properties & settings from Neon PostgreSQL
    dataRepository
      .getAll()
      .then((dbProps) => {
        if (active) setProperties(dbProps);
      })
      .catch((err) => {
        console.error('Failed to load properties from API:', err);
      })
      .finally(() => {
        if (active) setIsLoadingProperties(false);
      });

    dataRepository
      .getSettings()
      .then((settings) => {
        if (active) setSiteSettings(settings);
      })
      .catch((err) => {
        console.error('Failed to load site settings:', err);
      });

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(VISITOR_STORAGE_KEYS.LANG, lang);
    } catch { }
  };

  const updateSiteSettings = async (newSettings: SiteSettings) => {
    const saved = await dataRepository.updateSettings(newSettings);
    setSiteSettings(saved);
  };

  const addProperty = async (newProperty: Property) => {
    const created = await dataRepository.create(newProperty);
    setProperties((prev) => [created, ...prev]);
  };

  const updateProperty = async (updatedProp: Property) => {
    const saved = await dataRepository.update(updatedProp);
    setProperties((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
    setSelectedProperty((prev) => (prev?.id === saved.id ? saved : prev));
  };

  const deleteProperty = async (id: string) => {
    await dataRepository.delete(id);
    setProperties((prev) => prev.filter((p) => p.id !== id));
    setSelectedProperty((prev) => (prev?.id === id ? null : prev));
  };

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => {
      const exists = prev.includes(id);
      const next = exists
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(VISITOR_STORAGE_KEYS.FAV, JSON.stringify(next));
      } catch { }
      return next;
    });
  };

  const isFavourite = (id: string) => favourites.includes(id);

  const toggleCompare = (id: string) => {
    setComparedPropertyIds((prev) => {
      let next: string[];
      if (prev.includes(id)) {
        next = prev.filter((item) => item !== id);
      } else if (prev.length >= 3) {
        next = [...prev.slice(1), id];
      } else {
        next = [...prev, id];
      }
      try {
        localStorage.setItem(
          VISITOR_STORAGE_KEYS.COMPARE,
          JSON.stringify(next)
        );
      } catch { }
      return next;
    });
  };

  const clearCompare = () => {
    setComparedPropertyIds([]);
    try {
      localStorage.removeItem(VISITOR_STORAGE_KEYS.COMPARE);
    } catch { }
  };

  const addContactMessage = async (
    msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
  ) => {
    const saved = await dataRepository.saveContactMessage(msg);
    setContactMessages((prev) => [saved, ...prev]);
  };

  const addEstimationRequest = async (
    est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>
  ) => {
    const saved = await dataRepository.saveEstimationRequest(est);
    setEstimationRequests((prev) => [saved, ...prev]);
  };

  const addPropertyInquiry = async (
    inquiry: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>
  ) => {
    const saved = await dataRepository.savePropertyInquiry(inquiry);
    setPropertyInquiries((prev) => [saved, ...prev]);
  };

  const setCookieConsent = (consent: boolean) => {
    setCookieConsentState(consent);
    try {
      localStorage.setItem(
        VISITOR_STORAGE_KEYS.COOKIE,
        consent ? 'true' : 'false'
      );
    } catch { }
  };

  const t = translations[language] || translations.fr;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        properties,
        isLoadingProperties,
        refreshProperties,
        siteSettings,
        updateSiteSettings,
        addProperty,
        updateProperty,
        deleteProperty,
        favourites,
        toggleFavourite,
        isFavourite,
        comparedPropertyIds,
        toggleCompare,
        clearCompare,
        contactMessages,
        addContactMessage,
        estimationRequests,
        addEstimationRequest,
        propertyInquiries,
        addPropertyInquiry,
        refreshLeads,
        activeView,
        setActiveView,
        selectedProperty,
        setSelectedProperty,
        cookieConsent,
        setCookieConsent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};