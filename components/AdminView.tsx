'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getImageThumbUrl, isImageKitCdnUrl } from '@/lib/imageUtils';
import { useApp } from '@/context/AppContext';
import { Property, PropertyType, TransactionType, PropertyStatus } from '@/types/property';
import { SiteSettings } from '@/types/site';
import { formatMAD } from '@/lib/formatters';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import { authService, AdminUser } from '@/lib/auth/authService';
import {
  generateSmartReference,
  adaptReferenceToType,
  isReferenceDuplicate,
  PROPERTY_TYPE_CODES,
} from '@/lib/references';
import { PropertyImageManager } from '@/components/PropertyImageManager';
import {
  Lock,
  Plus,
  Edit2,
  Trash2,
  Download,
  CheckCircle,
  Save,
  LogOut,
  Building,
  Mail,
  Phone,
  Sliders,
  Eye,
  FileSpreadsheet,
  ArrowLeft,
  ShieldCheck,
  RotateCcw,
  Wand2,
  Camera,
  AlertTriangle,
} from 'lucide-react';

interface AdminViewProps {
  isStandalonePage?: boolean;
}

export const AdminView: React.FC<AdminViewProps> = ({ isStandalonePage = false }) => {
  const {
    properties,
    addProperty,
    updateProperty,
    deleteProperty,
    siteSettings,
    updateSiteSettings,
    contactMessages,
    estimationRequests,
    propertyInquiries,
    refreshLeads,
    language,
    setActiveView,
  } = useApp();


  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCheckingSession, setIsCheckingSession] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [usernameInput, setUsernameInput] = useState('admin@oasisvilleverteimmo.ma');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    let active = true;
    authService.checkSession().then((res) => {
      if (!active) return;
      setIsAuthenticated(res.authenticated);
      setCurrentUser(res.user);
      setIsCheckingSession(false);
    });
    return () => {
      active = false;
    };
  }, []);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'properties' | 'leads' | 'settings'>('properties');

  // Property Editor Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Partial<Property> | null>(null);

  // Site Settings Form State (tracks local edits while staying synced with DB settings)
  const [draftSettings, setDraftSettings] = useState<SiteSettings | null>(null);
  const settingsForm = draftSettings ?? siteSettings;
  const setSettingsForm = (updater: React.SetStateAction<SiteSettings>) => {
    setDraftSettings((prev) =>
      typeof updater === 'function' ? updater(prev ?? siteSettings) : updater
    );
  };
  const [settingsSaved, setSettingsSaved] = useState(false);

  const [isSavingProperty, setIsSavingProperty] = useState(false);
  const [propertySaveError, setPropertySaveError] = useState<string | null>(null);
  const [settingsError, setSettingsError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      refreshLeads();
    }
  }, [isAuthenticated, refreshLeads]);


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const res = await authService.login(passwordInput, usernameInput);
      if (res.success) {
        setIsAuthenticated(true);
        setCurrentUser(res.user || null);
        setAuthError(null);
        setPasswordInput('');
      } else {
        setAuthError(res.error || 'Identifiants administrateur incorrects.');
      }
    } catch {
      setAuthError('Erreur de connexion au serveur.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setPasswordInput('');
  };

  const handleCreateProperty = () => {
    const smartRef = generateSmartReference('villa', properties);
    const newProp: Partial<Property> = {
      id: `ovvi-${Date.now()}`,
      reference: smartRef,
      title: { fr: '', en: '' },
      description: { fr: '', en: '' },
      transaction: 'sale',
      type: 'villa',
      price: 5000000,
      surface: 350,
      bedrooms: 4,
      bathrooms: 4,
      neighborhood: 'Bouskoura Ville Verte',
      city: 'Bouskoura',
      features: ['Piscine', 'Jardin', 'Garage', 'Sécurité 24/7'],
      photos: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      ],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      isDemo: false,
      createdAt: new Date().toISOString(),
    };
    setEditingProperty(newProp);
    setIsEditing(true);
  };

  const handleTypeChange = (newType: PropertyType) => {
    if (!editingProperty) return;
    const currentRef = editingProperty.reference || '';
    const adaptedRef = adaptReferenceToType(currentRef, newType, properties);
    setEditingProperty({
      ...editingProperty,
      type: newType,
      reference: adaptedRef,
    });
  };

  const handleRegenerateReference = () => {
    if (!editingProperty) return;
    const currentType = editingProperty.type || 'villa';
    const nextRef = generateSmartReference(currentType, properties);
    setEditingProperty({
      ...editingProperty,
      reference: nextRef,
    });
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;
    setIsSavingProperty(true);
    setPropertySaveError(null);

    const finalTitle = {
      fr: editingProperty.title?.fr || 'Propriété Oasis Immo',
      en: editingProperty.title?.en || editingProperty.title?.fr || 'Oasis Immo Property',
    };
    const finalDesc = {
      fr: editingProperty.description?.fr || '',
      en: editingProperty.description?.en || editingProperty.description?.fr || '',
    };

    const finalProperty: Property = {
      id: editingProperty.id || `ovvi-${Date.now()}`,
      reference: editingProperty.reference || `OVVI-${Date.now().toString().slice(-4)}`,
      title: finalTitle,
      description: finalDesc,
      transaction: editingProperty.transaction || 'sale',
      type: editingProperty.type || 'villa',
      price: Number(editingProperty.price) || 0,
      surface: Number(editingProperty.surface) || 0,
      landArea: editingProperty.landArea ? Number(editingProperty.landArea) : undefined,
      bedrooms: Number(editingProperty.bedrooms) || 0,
      bathrooms: Number(editingProperty.bathrooms) || 0,
      neighborhood: editingProperty.neighborhood || 'Bouskoura Ville Verte',
      city: editingProperty.city || 'Bouskoura',
      address: editingProperty.address || '',
      features: editingProperty.features || [],
      photos:
        editingProperty.photos && editingProperty.photos.length > 0
          ? editingProperty.photos
          : [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          ],
      isExclusive: !!editingProperty.isExclusive,
      isFeatured: !!editingProperty.isFeatured,
      isNew: !!editingProperty.isNew,
      status: (editingProperty.status as PropertyStatus) || 'available',
      virtualTourUrl: editingProperty.virtualTourUrl || '',
      isDemo: !!editingProperty.isDemo,
      createdAt: editingProperty.createdAt || new Date().toISOString(),
    };

    try {
      const exists = properties.some((p) => p.id === finalProperty.id);
      if (exists) {
        await updateProperty(finalProperty);
      } else {
        await addProperty(finalProperty);
      }
      setIsEditing(false);
      setEditingProperty(null);
    } catch (err) {
      setPropertySaveError(
        err instanceof Error ? err.message : "Erreur lors de l'enregistrement du bien."
      );
    } finally {
      setIsSavingProperty(false);
    }
  };

  // CSV Export for Leads
  const handleExportCSV = () => {
    const allLeads = [
      ...contactMessages.map((m) => ({
        Type: 'Contact Message',
        Date: m.createdAt,
        Name: m.name,
        Phone: m.phone,
        Email: m.email,
        Project: m.projectType,
        Details: m.message,
        Ref: m.propertyReference || 'N/A',
      })),
      ...estimationRequests.map((est) => ({
        Type: 'Estimation Request',
        Date: est.createdAt,
        Name: est.ownerName,
        Phone: est.ownerPhone,
        Email: est.ownerEmail,
        Project: `Estimate ${est.propertyType} (${est.surface} m² in ${est.neighborhood || 'N/A'}, ${est.city || 'Maroc'})`,
        Details: est.comments || 'N/A',
        Ref: 'N/A',
      })),
      ...propertyInquiries.map((inq) => ({
        Type: 'Property Inquiry',
        Date: inq.createdAt,
        Name: inq.name,
        Phone: inq.phone,
        Email: inq.email,
        Project: inq.visitRequested ? 'Visit Request' : 'Information',
        Details: inq.message,
        Ref: inq.propertyReference,
      })),
    ];

    if (allLeads.length === 0) {
      alert(language === 'fr' ? 'Aucun prospect enregistré à exporter.' : 'No leads available to export.');
      return;
    }

    const headers = ['Type', 'Date', 'Name', 'Phone', 'Email', 'Project', 'Details', 'Ref'];
    const rows = allLeads.map((lead) => [
      `"${lead.Type}"`,
      `"${lead.Date}"`,
      `"${lead.Name}"`,
      `"${lead.Phone}"`,
      `"${lead.Email}"`,
      `"${lead.Project}"`,
      `"${(lead.Details || '').replace(/"/g, '""')}"`,
      `"${lead.Ref}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `leads_oasis_ville_verte_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsError(null);
    try {
      await updateSiteSettings(settingsForm);
      setDraftSettings(null);
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 3000);
    } catch (err) {
      setSettingsError(
        err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.'
      );
    }
  };

  if (isCheckingSession) {
    return (
      <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen flex items-center justify-center px-4 text-[#10261A]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#052E16] border-t-[#D4AF37] rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-600">
            {language === 'fr' ? 'Vérification de la session...' : 'Verifying session...'}
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[#FAF7EF] min-h-screen flex items-center justify-center px-4 text-[#10261A]">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#D4AF37]/50 shadow-2xl max-w-md w-full space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#052E16] text-[#F5D77A] mx-auto flex items-center justify-center shadow">
              <Lock className="w-6 h-6" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
              <ShieldCheck className="w-3 h-3 text-[#B8860B]" />
              <span>{language === 'fr' ? 'Accès Dédié Protégé' : 'Restricted Agent Access'}</span>
            </div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Espace Agence' : 'Agency Portal'}
            </h1>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              {language === 'fr'
                ? 'Console sécurisée pour la gestion des mandats, exclusivités et demandes clients.'
                : 'Secured area for listings, exclusives, and lead management.'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200">
                {authError}
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-slate-700 mb-1">
                {language === 'fr' ? 'Identifiant / Email' : 'Admin Email'}
              </label>
              <input
                id="admin-email"
                type="email"
                required
                placeholder="admin@oasisvilleverteimmo.ma"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-bold text-slate-700 mb-1">
                {language === 'fr' ? "Mot de passe d'accès" : 'Access Password'}
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                placeholder="••••••••••••"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-3 rounded-lg shadow text-xs uppercase tracking-wider hover:brightness-105 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {isAuthenticating && (
                <span className="w-3.5 h-3.5 border-2 border-[#052E16] border-t-transparent rounded-full animate-spin" />
              )}
              <span>{language === 'fr' ? 'Se Connecter' : 'Log In'}</span>
            </button>
          </form>

          {/* Discreet link back to site */}
          <div className="pt-2 text-center border-t border-slate-100">
            {isStandalonePage ? (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#052E16] font-medium transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'Retour au site public' : 'Return to Public Website'}</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#052E16] font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'Retour au site' : 'Back to Home'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-[#052E16] text-[#FAF7EF] rounded-2xl border border-[#D4AF37]/40 shadow-xl">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5D77A] block">
                Console d&apos;Administration
              </span>
              {currentUser && (
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-[#F5D77A]">
                  {currentUser.role}
                </span>
              )}
            </div>
            <h1 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl font-bold">
              Oasis Ville Verte Immo
            </h1>
            <p className="text-xs text-[#FAF7EF]/70 font-light mt-0.5">
              {currentUser ? currentUser.name : 'Direction Générale'}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {isStandalonePage ? (
              <Link
                href="/"
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF7EF] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'Site Public' : 'Public Site'}</span>
              </Link>
            ) : (
              <button
                onClick={() => setActiveView('home')}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF7EF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'Site Public' : 'Public Site'}</span>
              </button>
            )}

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-800/40 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{language === 'fr' ? 'Déconnexion' : 'Log Out'}</span>
            </button>
          </div>
        </div>

        {/* Admin Navigation Tabs - Horizontally scrollable on mobile */}
        <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-2 overflow-x-auto no-scrollbar flex-nowrap">
          <button
            onClick={() => setActiveTab('properties')}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${activeTab === 'properties'
              ? 'bg-[#052E16] text-[#F5D77A] shadow'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <Building className="w-4 h-4" />
            <span>{language === 'fr' ? 'Biens Immobiliers' : 'Properties'} ({properties.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'leads'
              ? 'bg-[#052E16] text-[#F5D77A] shadow'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <Mail className="w-4 h-4" />
            <span>
              {language === 'fr' ? 'Prospects & Demandes' : 'Leads & Inquiries'} (
              {contactMessages.length + estimationRequests.length + propertyInquiries.length})
            </span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'settings'
              ? 'bg-[#052E16] text-[#F5D77A] shadow'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <Sliders className="w-4 h-4" />
            <span>{language === 'fr' ? 'Paramètres Agence' : 'Site Settings'}</span>
          </button>
        </div>

        {/* TAB 1: PROPERTIES MANAGEMENT */}
        {activeTab === 'properties' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                  {language === 'fr' ? 'Gestion du Portefeuille' : 'Portfolio Management'}
                </h2>
                <p className="text-xs text-slate-500">
                  {language === 'fr'
                    ? 'Ajoutez, éditez ou archivez des biens avec titres et descriptions bilingues FR/EN.'
                    : 'Manage properties with bilingual French and English fields.'}
                </p>
              </div>

              <button
                onClick={handleCreateProperty}
                className="flex items-center gap-2 bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] font-bold px-4 py-2.5 rounded-xl text-xs shadow hover:brightness-105 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'fr' ? 'Ajouter un Bien' : 'Add Property'}</span>
              </button>
            </div>

            {/* Properties Table */}
            <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-md overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase">
                    <th className="p-3.5">Photo & Ref</th>
                    <th className="p-3.5">Titre</th>
                    <th className="p-3.5">Type & Trans.</th>
                    <th className="p-3.5">Ville & Quartier</th>
                    <th className="p-3.5">Prix (MAD)</th>
                    <th className="p-3.5">Statut</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {properties.map((prop) => (
                    <tr key={prop.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-12 h-9 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                            {prop.photos?.[0] ? (
                              <Image
                                src={getImageThumbUrl(prop.photos[0], 200)}
                                alt={prop.title.fr}
                                fill
                                sizes="48px"
                                className="object-cover"
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                unoptimized={prop.photos[0].startsWith('data:') || isImageKitCdnUrl(prop.photos[0])}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <Camera className="w-4 h-4" />
                              </div>
                            )}
                            {prop.photos?.length > 1 && (
                              <span className="absolute bottom-0.5 right-0.5 bg-black/70 text-white text-[9px] px-1 rounded font-mono">
                                {prop.photos.length}
                              </span>
                            )}
                          </div>
                          <div>
                            <span className="font-mono font-bold text-[#052E16] block tracking-wide">
                              {prop.reference}
                            </span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                              Code {PROPERTY_TYPE_CODES[prop.type] || 'V'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 max-w-xs truncate font-medium text-slate-800">
                        {prop.title.fr}
                      </td>
                      <td className="p-3.5">
                        <span className="capitalize font-medium">{prop.type}</span> ·{' '}
                        <span className="font-semibold text-[#B8860B]">{prop.transaction}</span>
                      </td>
                      <td className="p-3.5 text-slate-700">
                        <div className="font-semibold text-[#052E16]">{prop.city}</div>
                        <div className="text-[11px] text-slate-500">{prop.neighborhood}</div>
                      </td>
                      <td className="p-3.5 font-bold font-cinzel text-slate-900">
                        {formatMAD(prop.price, 'fr', { isRent: prop.transaction === 'rent' })}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${prop.status === 'available'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                            }`}
                        >
                          {prop.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingProperty(prop);
                            setIsEditing(true);
                          }}
                          className="p-1.5 text-[#052E16] hover:bg-slate-100 rounded cursor-pointer"
                          title="Éditer"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm(language === 'fr' ? 'Supprimer définitivement ce bien ?' : 'Delete this property?')) {
                              try {
                                await deleteProperty(prop.id);
                              } catch (err) {
                                alert(err instanceof Error ? err.message : 'Erreur lors de la suppression.');
                              }
                            }
                          }}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: LEADS & INQUIRIES */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                  {language === 'fr' ? 'Boîte de Réception des Prospects' : 'Leads & Inquiries Inbox'}
                </h2>
                <p className="text-xs text-slate-500">
                  {language === 'fr'
                    ? 'Retrouvez toutes les demandes de contact, d\'estimation et de visites clients reçues.'
                    : 'All received contact messages, valuation requests, and visit bookings.'}
                </p>
              </div>

              <button
                onClick={handleExportCSV}
                className="flex items-center gap-2 bg-[#052E16] text-[#F5D77A] font-bold px-4 py-2.5 rounded-xl text-xs shadow hover:bg-[#0A3D1F] transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{language === 'fr' ? 'Exporter en CSV' : 'Export to CSV'}</span>
              </button>
            </div>

            {/* Inquiries List */}
            <div className="space-y-4">
              {contactMessages.length === 0 &&
                estimationRequests.length === 0 &&
                propertyInquiries.length === 0 ? (
                <div className="p-10 bg-white rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
                  {language === 'fr' ? 'Aucun prospect pour le moment.' : 'No leads recorded yet.'}
                </div>
              ) : (
                <>
                  {/* Property inquiries */}
                  {propertyInquiries.map((inq) => (
                    <div key={inq.id} className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#B8860B] uppercase">
                          Demande de Visite · Réf: {inq.propertyReference}
                        </span>
                        <span className="text-slate-400">{inq.createdAt.slice(0, 10)}</span>
                      </div>
                      <h4 className="font-bold text-sm text-[#052E16]">{inq.name}</h4>
                      <p className="text-xs text-slate-600">
                        Tél : <a href={`tel:${inq.phone}`} className="font-semibold underline">{inq.phone}</a> · Email : <a href={`mailto:${inq.email}`} className="font-semibold underline">{inq.email}</a>
                      </p>
                      <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
                        {inq.message}
                      </p>
                    </div>
                  ))}

                  {/* Estimation requests */}
                  {estimationRequests.map((est) => (
                    <div key={est.id} className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-emerald-700 uppercase">
                          Demande d&apos;Estimation · {est.propertyType} ({est.surface} m² à {est.neighborhood ? `${est.neighborhood}, ` : ''}{est.city || 'Maroc'})
                        </span>
                        <span className="text-slate-400">{est.createdAt.slice(0, 10)}</span>
                      </div>
                      <h4 className="font-bold text-sm text-[#052E16]">{est.ownerName}</h4>
                      <p className="text-xs text-slate-600">
                        Tél : <a href={`tel:${est.ownerPhone}`} className="font-semibold underline">{est.ownerPhone}</a> · Email : <a href={`mailto:${est.ownerEmail}`} className="font-semibold underline">{est.ownerEmail}</a>
                      </p>
                      {est.comments && (
                        <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
                          {est.comments}
                        </p>
                      )}
                    </div>
                  ))}

                  {/* General Contact messages */}
                  {contactMessages.map((msg) => (
                    <div key={msg.id} className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#052E16] uppercase">
                          Message Contact · Projet: {msg.projectType}
                        </span>
                        <span className="text-slate-400">{msg.createdAt.slice(0, 10)}</span>
                      </div>
                      <h4 className="font-bold text-sm text-[#052E16]">{msg.name}</h4>
                      <p className="text-xs text-slate-600">
                        Tél : <a href={`tel:${msg.phone}`} className="font-semibold underline">{msg.phone}</a> · Email : <a href={`mailto:${msg.email}`} className="font-semibold underline">{msg.email}</a>
                      </p>
                      <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SITE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-md">
            <div className="mb-6 pb-4 border-b border-slate-100">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                {language === 'fr' ? 'Configuration de l\'Agence' : 'Agency Master Settings'}
              </h2>
              <p className="text-xs text-slate-500">
                {language === 'fr'
                  ? 'Source unique des coordonnées. Toute modification ici s\'applique immédiatement à tout le site.'
                  : 'Single settings source for all agency phone numbers, addresses, and hours.'}
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-6">
              {settingsSaved && (
                <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-300 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'fr' ? 'Paramètres sauvegardés avec succès !' : 'Settings saved successfully!'}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="agency-name" className="block text-xs font-bold text-slate-700 mb-1">Nom de l&apos;agence</label>
                  <input
                    id="agency-name"
                    type="text"
                    value={settingsForm.agencyName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, agencyName: e.target.value })}
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label htmlFor="agency-email" className="block text-xs font-bold text-slate-700 mb-1">Email de l&apos;agence</label>
                  <input
                    id="agency-email"
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="phone-mobile1" className="block text-xs font-bold text-slate-700 mb-1">Mobile 1 / WhatsApp</label>
                  <input
                    id="phone-mobile1"
                    type="text"
                    value={settingsForm.phones.mobile1}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        phones: { ...settingsForm.phones, mobile1: e.target.value },
                        whatsapp: e.target.value,
                      })
                    }
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label htmlFor="phone-mobile2" className="block text-xs font-bold text-slate-700 mb-1">Mobile 2</label>
                  <input
                    id="phone-mobile2"
                    type="text"
                    value={settingsForm.phones.mobile2}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        phones: { ...settingsForm.phones, mobile2: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label htmlFor="phone-fixed" className="block text-xs font-bold text-slate-700 mb-1">Téléphone Fixe</label>
                  <input
                    id="phone-fixed"
                    type="text"
                    value={settingsForm.phones.fixed}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        phones: { ...settingsForm.phones, fixed: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address-full" className="block text-xs font-bold text-slate-700 mb-1">Adresse postale complète</label>
                <input
                  id="address-full"
                  type="text"
                  value={settingsForm.address.fullFormatted}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      address: { ...settingsForm.address, fullFormatted: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tagline-fr" className="block text-xs font-bold text-slate-700 mb-1">Slogan FR</label>
                  <input
                    id="tagline-fr"
                    type="text"
                    value={settingsForm.tagline.fr}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        tagline: { ...settingsForm.tagline, fr: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label htmlFor="tagline-en" className="block text-xs font-bold text-slate-700 mb-1">Slogan EN</label>
                  <input
                    id="tagline-en"
                    type="text"
                    value={settingsForm.tagline.en}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        tagline: { ...settingsForm.tagline, en: e.target.value },
                      })
                    }
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 bg-[#052E16] text-[#F5D77A] font-bold px-6 py-2.5 rounded-lg text-xs shadow hover:bg-[#0A3D1F] cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Enregistrer les paramètres de l&apos;agence</span>
              </button>
            </form>
          </div>
        )}

        {/* PROPERTY EDITOR MODAL */}
        {isEditing && editingProperty && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#D4AF37]/50 shadow-2xl p-6 sm:p-10 my-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                    {editingProperty.id && properties.some((p) => p.id === editingProperty.id)
                      ? 'Éditer la Propriété'
                      : 'Ajouter une Nouvelle Propriété'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Référence dynamique selon le type de bien et gestion complète des visuels.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-[#052E16] text-[#F5D77A] px-2.5 py-1 rounded-md font-bold shadow-xs">
                    {editingProperty.reference || 'SANS-REF'}
                  </span>
                </div>
              </div>

              <form onSubmit={handleSaveProperty} className="space-y-6">
                {/* SECTION 1: REFERENCE ET TYPE DE BIEN */}
                <div className="p-4 bg-[#FAF7EF] rounded-2xl border border-[#D4AF37]/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#052E16] flex items-center gap-1.5">
                      <Wand2 className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>Référence & Type de Bien</span>
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Préfixes : <strong>V</strong> = Villa · <strong>A</strong> = Appartement · <strong>T</strong> = Terrain · <strong>B</strong> = Bureau · <strong>C</strong> = Commerce
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {/* Property Type Dropdown */}
                    <div>
                      <label htmlFor="prop-type" className="block text-xs font-bold text-slate-700 mb-1">
                        Type de bien *
                      </label>
                      <select
                        id="prop-type"
                        value={editingProperty.type}
                        onChange={(e) => handleTypeChange(e.target.value as PropertyType)}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800 font-semibold focus:border-[#052E16]"
                      >
                        <option value="villa">Villa (Code V)</option>
                        <option value="apartment">Appartement (Code A)</option>
                        <option value="land">Terrain (Code T)</option>
                        <option value="office">Bureau (Code B)</option>
                        <option value="commercial">Commerce / Local (Code C)</option>
                      </select>
                    </div>

                    {/* Reference Input with auto-generator */}
                    <div className="sm:col-span-2">
                      <div className="flex items-center justify-between mb-1">
                        <label htmlFor="prop-reference" className="text-xs font-bold text-slate-700">
                          Référence Oasis *
                        </label>
                        <button
                          type="button"
                          onClick={handleRegenerateReference}
                          className="inline-flex items-center gap-1 text-[11px] text-[#B8860B] hover:text-[#052E16] font-bold cursor-pointer"
                          title="Recalculer le numéro séquentiel suivant pour cette catégorie"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Générer réf. suivante</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <input
                            id="prop-reference"
                            type="text"
                            required
                            placeholder="ex: OVVI-V117"
                            value={editingProperty.reference || ''}
                            onChange={(e) =>
                              setEditingProperty({
                                ...editingProperty,
                                reference: e.target.value.toUpperCase().trim(),
                              })
                            }
                            className={`w-full bg-white border rounded-lg p-2.5 text-xs font-mono font-bold tracking-wider ${isReferenceDuplicate(
                              editingProperty.reference || '',
                              editingProperty.id,
                              properties
                            )
                              ? 'border-red-500 text-red-700 bg-red-50/50'
                              : 'border-slate-300 text-[#052E16]'
                              }`}
                          />
                        </div>
                        <span className="text-[11px] bg-slate-200/80 text-slate-700 font-mono px-2 py-2 rounded-lg font-bold shrink-0">
                          {editingProperty.type === 'villa'
                            ? 'VILLA'
                            : editingProperty.type === 'apartment'
                              ? 'APPART'
                              : editingProperty.type === 'land'
                                ? 'TERRAIN'
                                : editingProperty.type === 'commercial'
                                  ? 'COMMERCE'
                                  : 'BUREAU'}
                        </span>
                      </div>

                      {/* Duplicate warning */}
                      {isReferenceDuplicate(
                        editingProperty.reference || '',
                        editingProperty.id,
                        properties
                      ) && (
                          <div className="flex items-center gap-1.5 text-[11px] text-red-600 font-semibold mt-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>Attention : cette référence existe déjà pour un autre bien.</span>
                          </div>
                        )}
                    </div>
                  </div>
                </div>

                {/* SECTION 2: TITRES ET DESCRIPTIONS BILINGUES */}
                <div className="space-y-4">
                  {/* Titles FR & EN */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prop-title-fr" className="block text-xs font-bold text-slate-700 mb-1">Titre (Français) *</label>
                      <input
                        id="prop-title-fr"
                        type="text"
                        required
                        placeholder="Ex: Villa contemporaine avec piscine à Bouskoura"
                        value={editingProperty.title?.fr || ''}
                        onChange={(e) =>
                          setEditingProperty({
                            ...editingProperty,
                            title: { ...(editingProperty.title || { en: '' }), fr: e.target.value },
                          })
                        }
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="prop-title-en" className="block text-xs font-bold text-slate-700 mb-1">Title (English) - optionnel</label>
                      <input
                        id="prop-title-en"
                        type="text"
                        placeholder="Si vide, reprendra le français"
                        value={editingProperty.title?.en || ''}
                        onChange={(e) =>
                          setEditingProperty({
                            ...editingProperty,
                            title: { ...(editingProperty.title || { fr: '' }), en: e.target.value },
                          })
                        }
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Transaction, Price, Surface, Land */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label htmlFor="prop-transaction" className="block text-xs font-bold text-slate-700 mb-1">Transaction</label>
                      <select
                        id="prop-transaction"
                        value={editingProperty.transaction}
                        onChange={(e) =>
                          setEditingProperty({ ...editingProperty, transaction: e.target.value as TransactionType })
                        }
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                      >
                        <option value="sale">Vente</option>
                        <option value="rent">Location</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="prop-price" className="block text-xs font-bold text-slate-700 mb-1">Prix (MAD) *</label>
                      <input
                        id="prop-price"
                        type="number"
                        required
                        value={editingProperty.price || ''}
                        onChange={(e) => setEditingProperty({ ...editingProperty, price: Number(e.target.value) })}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800 font-bold"
                      />
                    </div>

                    <div>
                      <label htmlFor="prop-surface" className="block text-xs font-bold text-slate-700 mb-1">Surface Habitable (m²)</label>
                      <input
                        id="prop-surface"
                        type="number"
                        required
                        value={editingProperty.surface || ''}
                        onChange={(e) => setEditingProperty({ ...editingProperty, surface: Number(e.target.value) })}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="prop-land-area" className="block text-xs font-bold text-slate-700 mb-1">Surface Terrain (m²)</label>
                      <input
                        id="prop-land-area"
                        type="number"
                        placeholder="Optionnel"
                        value={editingProperty.landArea || ''}
                        onChange={(e) =>
                          setEditingProperty({
                            ...editingProperty,
                            landArea: e.target.value ? Number(e.target.value) : undefined,
                          })
                        }
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Bedrooms & Bathrooms */}
                  {(editingProperty.type === 'villa' || editingProperty.type === 'apartment') && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="prop-bedrooms" className="block text-xs font-bold text-slate-700 mb-1">Chambres</label>
                        <input
                          id="prop-bedrooms"
                          type="number"
                          value={editingProperty.bedrooms || ''}
                          onChange={(e) => setEditingProperty({ ...editingProperty, bedrooms: Number(e.target.value) })}
                          className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                        />
                      </div>
                      <div>
                        <label htmlFor="prop-bathrooms" className="block text-xs font-bold text-slate-700 mb-1">Salles de bain</label>
                        <input
                          id="prop-bathrooms"
                          type="number"
                          value={editingProperty.bathrooms || ''}
                          onChange={(e) => setEditingProperty({ ...editingProperty, bathrooms: Number(e.target.value) })}
                          className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                        />
                      </div>
                    </div>
                  )}

                  {/* City & Neighborhood (Morocco-wide) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prop-city" className="block text-xs font-bold text-slate-700 mb-1">
                        Ville (Maroc)
                      </label>
                      <input
                        id="prop-city"
                        type="text"
                        list="admin-cities-list"
                        placeholder="Ex: Bouskoura, Casablanca, Marrakech, Rabat..."
                        value={editingProperty.city || ''}
                        onChange={(e) => setEditingProperty({ ...editingProperty, city: e.target.value })}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                      />
                      <datalist id="admin-cities-list">
                        {MOROCCO_CITIES.map((c) => (
                          <option key={c} value={c} />
                        ))}
                      </datalist>
                    </div>

                    <div>
                      <label htmlFor="prop-neighborhood" className="block text-xs font-bold text-slate-700 mb-1">
                        Quartier / Secteur
                      </label>
                      <input
                        id="prop-neighborhood"
                        type="text"
                        list="admin-quartiers-list"
                        placeholder="Ex: Bouskoura Ville Verte, Californie, CFC..."
                        value={editingProperty.neighborhood || ''}
                        onChange={(e) => setEditingProperty({ ...editingProperty, neighborhood: e.target.value })}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs text-slate-800"
                      />
                      <datalist id="admin-quartiers-list">
                        {getQuartiersForCity(editingProperty.city || '').map((q) => (
                          <option key={q} value={q} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  {/* Descriptions FR & EN */}
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="prop-desc-fr" className="block text-xs font-bold text-slate-700 mb-1">Description (FR)</label>
                      <textarea
                        id="prop-desc-fr"
                        rows={3}
                        value={editingProperty.description?.fr || ''}
                        onChange={(e) =>
                          setEditingProperty({
                            ...editingProperty,
                            description: { ...(editingProperty.description || { en: '' }), fr: e.target.value },
                          })
                        }
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="prop-desc-en" className="block text-xs font-bold text-slate-700 mb-1">Description (EN)</label>
                      <textarea
                        id="prop-desc-en"
                        rows={3}
                        placeholder="Si vide, utilisera la version française"
                        value={editingProperty.description?.en || ''}
                        onChange={(e) =>
                          setEditingProperty({
                            ...editingProperty,
                            description: { ...(editingProperty.description || { fr: '' }), en: e.target.value },
                          })
                        }
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 3: GESTIONNAIRE D'IMAGES DÉDIÉ */}
                <div className="p-4 bg-white rounded-2xl border border-[#D4AF37]/50 shadow-xs">
                  <PropertyImageManager
                    photos={editingProperty.photos || []}
                    onChange={(newPhotos) =>
                      setEditingProperty({
                        ...editingProperty,
                        photos: newPhotos,
                      })
                    }
                    propertyType={editingProperty.type}
                    propertyReference={editingProperty.reference}
                  />
                </div>

                {/* SECTION 4: BADGES & OPTIONS */}
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!editingProperty.isExclusive}
                      onChange={(e) => setEditingProperty({ ...editingProperty, isExclusive: e.target.checked })}
                      className="accent-[#052E16]"
                    />
                    <span>⭐ Exclusivité Oasis</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!editingProperty.isNew}
                      onChange={(e) => setEditingProperty({ ...editingProperty, isNew: e.target.checked })}
                      className="accent-[#052E16]"
                    />
                    <span>Nouveau</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!editingProperty.isDemo}
                      onChange={(e) => setEditingProperty({ ...editingProperty, isDemo: e.target.checked })}
                      className="accent-[#052E16]"
                    />
                    <span>Étiquette DEMO</span>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setEditingProperty(null);
                    }}
                    className="px-5 py-2 text-xs font-bold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Annuler
                  </button>
                  {propertySaveError && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{propertySaveError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={isSavingProperty}
                    className="px-6 py-2.5 text-xs font-bold rounded-lg bg-[#052E16] text-[#F5D77A] hover:bg-[#0A3D1F] shadow cursor-pointer disabled:opacity-50"
                  >
                    {isSavingProperty ? 'Enregistrement...' : 'Enregistrer la Propriété'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
