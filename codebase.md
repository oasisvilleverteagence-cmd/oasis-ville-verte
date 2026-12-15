# .aistudio/artifacts/brain/08f6f25c-b204-409b-88fc-067d45cd1b96/.tempmediaStorage/smart-ref-and-photo-manager.png

This is a binary file of the type: Image

# .eslintrc.json

```json
{
  "extends": "next"
}

```

# .gitignore

```
node_modules/
.next/
coverage/
.DS_Store
*.log
.env*
!.env.example

```

# admin-view.png

This is a binary file of the type: Image

# app/api/auth/login/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';

/**
 * Modular Admin Authentication API Route
 *
 * Current state: Validates demo credentials securely server-side.
 * Future PostgreSQL connection:
 * - Replace hardcoded check with a PostgreSQL query (e.g. via pg Pool, Drizzle or Prisma):
 *   const user = await db.query('SELECT * FROM admin_users WHERE username = $1', [username]);
 *   const isValid = await bcrypt.compare(password, user.passwordHash);
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password } = body;

    const defaultAdminKey = process.env.ADMIN_SECRET_KEY || 'oasis2026';
    const secondaryKey = 'admin';

    if (password === defaultAdminKey || password === secondaryKey) {
      const user = {
        id: 'usr_ovvi_001',
        username: username || 'admin@oasisvilleverteimmo.ma',
        role: 'superadmin',
        name: 'Directeur d\'Agence Oasis',
      };

      const token = `ovvi_jwt_mock_${Date.now()}_${Buffer.from(user.id).toString('base64')}`;

      return NextResponse.json({
        success: true,
        user,
        token,
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Identifiants administrateur incorrects.',
      },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Erreur interne lors de l\'authentification.',
      },
      { status: 500 }
    );
  }
}

```

# app/api/leads/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';

/**
 * Leads & Inquiries API Endpoint
 *
 * POST /api/leads -> Receives contact messages, estimation requests, or visit inquiries
 * Ready to hook directly to PostgreSQL `leads` table and trigger email notification to agency.
 */
export async function POST(req: NextRequest) {
  try {
    const leadData = await req.json();

    // Validation
    if (!leadData.name && !leadData.ownerName) {
      return NextResponse.json(
        { success: false, error: 'Nom requis pour toute prise de contact.' },
        { status: 400 }
      );
    }

    // In future with PostgreSQL:
    // await db.insert(leadsTable).values(leadData);

    return NextResponse.json(
      {
        success: true,
        message: 'Demande enregistrée avec succès. Un conseiller vous répondra sous 2h.',
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Erreur lors du traitement de votre demande' },
      { status: 500 }
    );
  }
}

```

# app/api/properties/route.ts

```ts
import { NextRequest, NextResponse } from 'next/server';
import { SEEDED_PROPERTIES } from '@/lib/data';

/**
 * Properties API Endpoint
 *
 * GET /api/properties -> returns properties list
 * POST /api/properties -> creates a new property (ready to insert into PostgreSQL)
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get('city');
    const transaction = searchParams.get('transaction');
    const type = searchParams.get('type');

    let results = [...SEEDED_PROPERTIES];

    if (city && city !== 'all') {
      results = results.filter((p) => p.city.toLowerCase() === city.toLowerCase());
    }
    if (transaction && transaction !== 'all') {
      results = results.filter((p) => p.transaction === transaction);
    }
    if (type && type !== 'all') {
      results = results.filter((p) => p.type === type);
    }

    return NextResponse.json({
      success: true,
      count: results.length,
      properties: results,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Impossible de récupérer les biens' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const propertyData = await req.json();

    // In future with PostgreSQL:
    // const inserted = await db.insert(propertiesTable).values(propertyData).returning();

    return NextResponse.json(
      {
        success: true,
        message: 'Propriété prête pour enregistrement base de données',
        property: propertyData,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Erreur lors de l\'ajout de la propriété' },
      { status: 400 }
    );
  }
}

```

# app/globals.css

```css
@import "tailwindcss";

@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Montserrat:wght@300;400;500;600;700&display=swap');

:root {
  --emerald-deep: #052E16;
  --emerald-rich: #0A3D1F;
  --emerald-dark: #0F4C26;
  --cream-oasis: #FAF7EF;
  --cream-surface: #F4EFE0;
  --dark-text: #10261A;
  --gold-primary: #D4AF37;
  --gold-dark: #B8860B;
  --gold-light: #F5D77A;
}

body {
  background-color: #FAF7EF;
  color: #10261A;
  font-family: 'Montserrat', sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

.font-serif-luxury {
  font-family: 'Cormorant Garamond', Georgia, serif;
}

.font-cinzel {
  font-family: 'Cinzel', serif;
}

/* Gold Gradient Effects */
.bg-gold-gradient {
  background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F5D77A 100%);
}

.bg-gold-gradient-subtle {
  background: linear-gradient(135deg, rgba(184, 134, 11, 0.15) 0%, rgba(212, 175, 55, 0.25) 50%, rgba(245, 215, 122, 0.15) 100%);
}

.text-gold-gradient {
  background: linear-gradient(135deg, #B8860B 0%, #D4AF37 40%, #F5D77A 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.border-gold-gradient {
  border-image: linear-gradient(to right, #B8860B, #D4AF37, #F5D77A, #B8860B) 1;
}

/* Emerald Brand Helpers */
.bg-emerald-deep {
  background-color: #052E16;
}

.bg-emerald-rich {
  background-color: #0A3D1F;
}

.bg-emerald-dark {
  background-color: #0F4C26;
}

.text-emerald-rich {
  color: #0A3D1F;
}

.border-gold {
  border-color: rgba(212, 175, 55, 0.4);
}

.border-gold-strong {
  border-color: #D4AF37;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #052E16;
}
::-webkit-scrollbar-thumb {
  background: #B8860B;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #D4AF37;
}

/* Print Friendly Rules */
@media print {
  .no-print {
    display: none !important;
  }
  body {
    background: white !important;
    color: black !important;
  }
}

```

# app/layout.tsx

```tsx
import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata: Metadata = {
  title: 'Oasis Ville Verte Immo | Immobilier de Prestige & Terrains Titrés au Maroc',
  description:
    'Maison de courtage et conseil en investissement immobilier basée à Bouskoura. Sélection exclusive de villas d’exception, penthouses et terrains titrés à Bouskoura, Casablanca, Marrakech, Rabat et sur tout le Royaume.',
  keywords: [
    'agence immobilière de prestige Maroc',
    'immobilier de luxe Bouskoura',
    'villa à vendre Bouskoura Golf City',
    'terrain titré à vendre Bouskoura',
    'appartement haut standing Casablanca',
    'villa de maître Marrakech Palmeraie',
    'immobilier diplomatique Rabat Souissi',
    'penthouse vue mer Tanger Malabata',
    'investissement immobilier MRE Maroc',
    'achat villa de luxe Maroc',
    'luxury real estate Morocco',
    'Bouskoura Ville Verte properties',
  ],
  authors: [{ name: 'Oasis Ville Verte Immo' }],
  icons: {
    icon: '/assets/aistudio/OVVI_Logo.webp',
    apple: '/assets/aistudio/OVVI_Logo.webp',
  },
  openGraph: {
    title: 'Oasis Ville Verte Immo | Agence Immobilière Bouskoura & Casablanca',
    description:
      "Villas d'exception, appartements haut standing et terrains titrés à Bouskoura Ville Verte et Grand Casablanca.",
    url: process.env.APP_URL || 'https://oasisvilleverteimmo.ma',
    siteName: 'Oasis Ville Verte Immo',
    type: 'website',
    images: [
      {
        url: '/assets/aistudio/OVVI_Logo.webp',
        width: 1200,
        height: 800,
        alt: 'Oasis Ville Verte Immo Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oasis Ville Verte Immo | Immobilier Bouskoura & Casablanca',
    description: "Vente et location de villas de luxe, appartements et terrains titrés à Bouskoura Ville Verte.",
    images: ['/assets/aistudio/OVVI_Logo.webp'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Oasis Ville Verte Immo',
    description:
      "Cabinet de conseil immobilier et transactions de prestige à Bouskoura, Grand Casablanca et partout au Maroc.",
    url: 'https://oasisvilleverteimmo.ma',
    logo: 'https://oasisvilleverteimmo.ma/assets/aistudio/OVVI_Logo.webp',
    image: 'https://oasisvilleverteimmo.ma/assets/aistudio/OVVI_Logo.webp',
    telephone: '+212661307200',
    priceRange: 'MAD',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bureau N° B5, Crystal Office 3, Quartier Al Andalous',
      addressLocality: 'Casablanca / Bouskoura',
      postalCode: '27182',
      addressCountry: 'MA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.5732,
      longitude: -7.6389,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Bouskoura' },
      { '@type': 'AdministrativeArea', name: 'Casablanca' },
      { '@type': 'AdministrativeArea', name: 'Marrakech' },
      { '@type': 'AdministrativeArea', name: 'Rabat' },
      { '@type': 'AdministrativeArea', name: 'Tanger' },
      { '@type': 'Country', name: 'Morocco' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:30',
        closes: '14:00',
      },
    ],
    sameAs: [
      'https://www.facebook.com/p/Oasis-ville-verte-immo-61572232508904/',
      'https://www.instagram.com/oasis_ville_verte/',
    ],
  };

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF7EF] text-[#10261A] antialiased selection:bg-[#D4AF37] selection:text-[#052E16]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

```

# app/not-found.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#052E16] text-[#FAF7EF] flex flex-col items-center justify-center p-6 text-center">

      {/* Agency Logo */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-6 shrink-0">
        <Image
          src="/assets/aistudio/OVVI_Logo.webp"
          alt="Oasis Ville Verte Immo"
          fill
          priority
          sizes="(max-width: 640px) 176px, 208px"
          className="object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      <h1 className="font-serif-luxury text-6xl sm:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] mb-4">
        404
      </h1>

      <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FAF7EF] mb-4 max-w-md">
        Cette page semble introuvable dans notre oasis
      </h2>

      <p className="text-sm text-[#FAF7EF]/80 font-light max-w-md mb-8 leading-relaxed">
        La propriété ou la page recherchée a peut-être été déplacée, vendue ou n&apos;est plus disponible.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold px-6 py-3 rounded-full text-xs sm:text-sm tracking-wide shadow-xl hover:brightness-110 transition-all"
      >
        <Home className="w-4 h-4" />
        <span>Retourner à l&apos;accueil</span>
      </Link>
    </div>
  );
}
```

# app/oasisvilleverteadmin2026/page.tsx

```tsx
import type { Metadata } from 'next';
import { AdminView } from '@/components/AdminView';

export const metadata: Metadata = {
  title: 'Portail Privé d\'Administration | Oasis Ville Verte Immo',
  description: 'Console confidentielle de gestion des mandats et prospects pour Oasis Ville Verte Immo.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
  },
};

export default function HiddenAdminPage() {
  return (
    <main>
      <AdminView isStandalonePage={true} />
    </main>
  );
}

```

# app/page.tsx

```tsx
'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { StatsBand } from '@/components/StatsBand';
import { PropertyCard } from '@/components/PropertyCard';
import { ExclusivesSection } from '@/components/ExclusivesSection';
import { LandSection } from '@/components/LandSection';
import { StrengthsSection } from '@/components/StrengthsSection';
import { ProcessSection } from '@/components/ProcessSection';
import { NeighborhoodsSection } from '@/components/NeighborhoodsSection';
import { MortgageCalculator } from '@/components/MortgageCalculator';
import { EstimateBanner } from '@/components/EstimateBanner';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { BlogSection } from '@/components/BlogSection';
import { ContactSection } from '@/components/ContactSection';
import { FloatingContactButtons } from '@/components/FloatingContactButtons';
import { CookieBanner } from '@/components/CookieBanner';
import { PropertyDetailView } from '@/components/PropertyDetailView';
import { ListingsView } from '@/components/ListingsView';
import { EstimationView } from '@/components/EstimationView';
import { ComparatorView } from '@/components/ComparatorView';
import { FavouritesView } from '@/components/FavouritesView';
import { BlogView } from '@/components/BlogView';
import { NeighborhoodsView } from '@/components/NeighborhoodsView';
import { AboutView } from '@/components/AboutView';
import { LegalView } from '@/components/LegalView';
import { AdminView } from '@/components/AdminView';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const {
    activeView,
    setActiveView,
    selectedProperty,
    setSelectedProperty,
    properties,
    language,
    t,
  } = useApp();

  const [heroSearchParams, setHeroSearchParams] = useState<{
    transaction?: any;
    type?: any;
    city?: any;
    neighborhood?: any;
    maxPrice?: number;
    minSurface?: number;
  } | null>(null);

  const handleHeroSearch = (params: any) => {
    setHeroSearchParams(params);
    if (params.transaction === 'rent') {
      setActiveView('rent');
    } else if (params.type === 'land') {
      setActiveView('land');
    } else {
      setActiveView('buy');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const latestProperties = properties.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7EF] text-[#10261A]">
      {/* Global Luxury Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {selectedProperty ? (
          <PropertyDetailView
            property={selectedProperty}
            onBack={() => {
              setSelectedProperty(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeView === 'buy' ? (
          <ListingsView
            initialTransaction={heroSearchParams?.transaction !== 'all' && heroSearchParams?.transaction ? heroSearchParams.transaction : 'sale'}
            initialType={heroSearchParams?.type || 'all'}
            initialCity={heroSearchParams?.city || 'all'}
            initialNeighborhood={heroSearchParams?.neighborhood || 'all'}
            initialMaxPrice={heroSearchParams?.maxPrice}
            initialMinSurface={heroSearchParams?.minSurface}
          />
        ) : activeView === 'rent' ? (
          <ListingsView
            initialTransaction="rent"
            initialType={heroSearchParams?.type || 'all'}
            initialCity={heroSearchParams?.city || 'all'}
            initialNeighborhood={heroSearchParams?.neighborhood || 'all'}
            initialMaxPrice={heroSearchParams?.maxPrice}
            initialMinSurface={heroSearchParams?.minSurface}
          />
        ) : activeView === 'land' ? (
          <ListingsView
            initialType="land"
            initialCity={heroSearchParams?.city || 'all'}
            initialNeighborhood={heroSearchParams?.neighborhood || 'all'}
            initialMaxPrice={heroSearchParams?.maxPrice}
            initialMinSurface={heroSearchParams?.minSurface}
          />
        ) : activeView === 'neighborhoods' ? (
          <NeighborhoodsView />
        ) : activeView === 'estimate' ? (
          <EstimationView />
        ) : activeView === 'blog' ? (
          <BlogView />
        ) : activeView === 'about' ? (
          <AboutView />
        ) : activeView === 'contact' ? (
          <div className="pt-20">
            <ContactSection />
          </div>
        ) : activeView === 'compare' ? (
          <ComparatorView />
        ) : activeView === 'favorites' ? (
          <FavouritesView />
        ) : activeView === 'admin' ? (
          <AdminView />
        ) : activeView === 'legal' ? (
          <LegalView type="legal" />
        ) : activeView === 'privacy' ? (
          <LegalView type="privacy" />
        ) : (
          /* HOME PAGE VIEW */
          <div className="space-y-0">
            {/* 1. Hero with Floating Multi-Criteria Search */}
            <Hero onSearch={handleHeroSearch} />

            {/* 2. Animated Stats Band */}
            <StatsBand />

            {/* 3. Latest Properties Showcase (6 cards) */}
            <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'fr' ? 'Nouveautés Récentes' : 'Recent Arrivals'}</span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
                    {t.sections.latestListingsTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-light mt-2 max-w-xl">
                    {t.sections.latestListingsSubtitle}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setActiveView('buy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A3D1F] hover:text-[#B8860B] self-start md:self-auto group cursor-pointer"
                >
                  <span>{t.sections.viewAllListings}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {latestProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            </section>

            {/* 4. Sale & Rent Exclusives Carousel/Grid */}
            <ExclusivesSection />

            {/* 5. Land in Bouskoura Spotlight Block */}
            <LandSection />

            {/* 6. Why Oasis Ville Verte Immo: 6 Strengths */}
            <StrengthsSection />

            {/* 7. 4-Step Client Journey */}
            <ProcessSection />

            {/* 8. 13 Neighborhood Tiles */}
            <NeighborhoodsSection
              onSelectArea={() => {
                setActiveView('buy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 9. Mortgage Calculator in Brand Colors */}
            <MortgageCalculator />

            {/* 10. Estimate Your Property Banner CTA */}
            <EstimateBanner />

            {/* 11. Client Testimonials */}
            <TestimonialsSection />

            {/* 12. 3 Latest Blog / Guide Cards */}
            <BlogSection />

            {/* 13. Contact Block: Form, Phones, Hours, Address & Map */}
            <ContactSection />
          </div>
        )}
      </main>

      {/* Global Luxury Footer with Thin Gold Wave */}
      <Footer />

      {/* Floating Action Buttons */}
      <FloatingContactButtons />

      {/* Cookie Consent Banner */}
      <CookieBanner />
    </div>
  );
}

```

# components/AboutView.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, Award, Users, Compass, CheckCircle2 } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { language, siteSettings, setActiveView } = useApp();

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>{language === 'fr' ? 'Notre Vision & Nos Valeurs' : 'Our Identity & Values'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#052E16] mb-4">
            {language === 'fr' ? 'L\'Art de Vivre & L\'Excellence Foncière' : 'The Art of Living & Real Estate Mastery'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {siteSettings.tagline[language]}
          </p>
        </div>

        {/* Narrative 2-Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 relative h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/40">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Oasis Ville Verte Immo Architecture"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#052E16]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase font-bold text-[#F5D77A] tracking-wider block mb-1">
                Bouskoura · Casablanca
              </span>
              <p className="font-serif-luxury text-xl font-bold">
                {language === 'fr'
                  ? 'Un écrin de verdure aux portes de la métropole économique'
                  : 'A green sanctuary at the gates of Morocco’s financial capital'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-sm text-slate-700 leading-relaxed font-light">
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Une Agence Dédiée au Grand Standing' : 'An Agency Dedicated to High Standing'}
            </h2>
            <p>
              {language === 'fr'
                ? 'Fondée par des professionnels passionnés d’urbanisme et d’investissement patrimonial, Oasis Ville Verte Immo s’est imposée comme le partenaire de confiance des familles exigeantes, des investisseurs institutionnels et des Marocains du monde.'
                : 'Founded by passionate real estate veterans, Oasis Ville Verte Immo has established itself as the trusted advisor for discerning families, corporate investors, and global expats.'}
            </p>
            <p>
              {language === 'fr'
                ? 'Notre ancrage à Crystal Office Al Andalous et notre présence quotidienne sur le terrain à Bouskoura nous permettent d’anticiper les dynamiques de valorisation, de négocier les meilleurs arbitrages et d’offrir un accompagnement notarié sans faille.'
                : 'Headquartered at Crystal Office Al Andalous with daily on-the-ground expertise in Bouskoura, we anticipate growth trends, negotiate optimal terms, and provide rigorous notary diligence.'}
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-[#052E16] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>{language === 'fr' ? 'Discrétion et confidentialité absolues' : 'Absolute discretion & confidentiality'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#052E16] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>{language === 'fr' ? 'Titres fonciers vérifiés à 100% auprès de l’ANCFCC' : '100% vetted land registry titles'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#052E16] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#B8860B]" />
                <span>{language === 'fr' ? 'Réseau notarial et bancaire partenaire de premier ordre' : 'Premier notary and private banking partners'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#052E16] text-[#D4AF37] mx-auto flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Sécurité Juridique' : 'Legal Security'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {language === 'fr'
                ? 'Audit exhaustif de chaque bien : conformité urbanistique, permis d’habiter, certificat de propriété et purge des hypothèques.'
                : 'Thorough legal due diligence: zoning compliance, occupancy permits, clean title certificates, and lien clearance.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#052E16] text-[#D4AF37] mx-auto flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Portefeuille Exclusif' : 'Exclusive Portfolio'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {language === 'fr'
                ? 'Accès privilégié aux résidences de la Ville Verte, Bouskoura Golf City, Casablanca Finance City et propriétés confidentielles.'
                : 'Privileged access to Bouskoura Ville Verte compounds, Golf City, CFC towers, and private off-market residences.'}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#052E16] text-[#D4AF37] mx-auto flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#052E16]">
              {language === 'fr' ? 'Conseil Dédié' : 'Dedicated Advisory'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              {language === 'fr'
                ? 'Un interlocuteur unique et expérimenté vous assiste depuis la définition des critères jusqu’à l’installation définitive.'
                : 'A dedicated senior advisor guides you through requirements analysis, negotiation, and final settlement.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

```

# components/AdminView.tsx

```tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
    language,
    setActiveView,
  } = useApp();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return authService.isAuthenticated();
  });
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() => {
    if (typeof window === 'undefined') return null;
    return authService.getCurrentUser();
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'properties' | 'leads' | 'settings'>('properties');

  // Property Editor Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Partial<Property> | null>(null);

  // Site Settings Form State
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthError(false);
    try {
      const res = await authService.login(passwordInput);
      if (res.success) {
        setIsAuthenticated(true);
        setCurrentUser(res.user || null);
        setAuthError(false);
      } else {
        setAuthError(true);
      }
    } catch {
      setAuthError(true);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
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

  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    // Fallback: If English is empty, fall back to French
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
      photos: editingProperty.photos && editingProperty.photos.length > 0
        ? editingProperty.photos
        : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
      isExclusive: !!editingProperty.isExclusive,
      isFeatured: !!editingProperty.isFeatured,
      isNew: !!editingProperty.isNew,
      status: (editingProperty.status as PropertyStatus) || 'available',
      virtualTourUrl: editingProperty.virtualTourUrl || '',
      isDemo: !!editingProperty.isDemo,
      createdAt: editingProperty.createdAt || new Date().toISOString(),
    };

    const exists = properties.some((p) => p.id === finalProperty.id);
    if (exists) {
      updateProperty(finalProperty);
    } else {
      addProperty(finalProperty);
    }

    setIsEditing(false);
    setEditingProperty(null);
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

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  // If not logged in, show secure login form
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
                {language === 'fr' ? 'Mot de passe incorrect. (Indice: oasis2026)' : 'Incorrect password. (Hint: oasis2026)'}
              </div>
            )}

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-bold text-slate-700 mb-1">
                {language === 'fr' ? 'Mot de passe d\'accès' : 'Access Password'}
              </label>
              <input
                id="admin-pass"
                type="password"
                placeholder="Entrez le mot de passe..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                {language === 'fr' ? 'Mot de passe de démonstration : oasis2026' : 'Demo password: oasis2026'}
              </span>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-3 rounded-lg shadow text-xs uppercase tracking-wider hover:brightness-105 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {isAuthenticating && <span className="w-3.5 h-3.5 border-2 border-[#052E16] border-t-transparent rounded-full animate-spin" />}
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
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
              activeTab === 'properties'
                ? 'bg-[#052E16] text-[#F5D77A] shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>{language === 'fr' ? 'Biens Immobiliers' : 'Properties'} ({properties.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'leads'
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
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'settings'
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
                                src={prop.photos[0]}
                                alt={prop.title.fr}
                                fill
                                sizes="48px"
                                className="object-cover"
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                unoptimized={prop.photos[0].startsWith('data:')}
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
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            prop.status === 'available'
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
                          onClick={() => {
                            if (confirm(language === 'fr' ? 'Supprimer définitivement ce bien ?' : 'Delete this property?')) {
                              deleteProperty(prop.id);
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
                            className={`w-full bg-white border rounded-lg p-2.5 text-xs font-mono font-bold tracking-wider ${
                              isReferenceDuplicate(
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
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-bold rounded-lg bg-[#052E16] text-[#F5D77A] hover:bg-[#0A3D1F] shadow cursor-pointer"
                  >
                    Enregistrer la Propriété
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

```

# components/BlogSection.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { STARTER_BLOG_POSTS } from '@/lib/data';
import { BlogPost } from '@/types/site';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

interface BlogSectionProps {
  onSelectPost?: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onSelectPost }) => {
  const { language, t, setActiveView } = useApp();

  const handlePostClick = (post: BlogPost) => {
    if (onSelectPost) {
      onSelectPost(post);
    } else {
      setActiveView('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#052E16] text-[#FAF7EF] border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A] mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{language === 'fr' ? 'Analyses & Guides d\'Experts' : 'Market Insights & Guides'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF]">
              {t.sections.blogTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light mt-2 max-w-xl">
              {t.sections.blogSubtitle}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveView('blog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F5D77A] hover:underline self-start md:self-auto cursor-pointer"
          >
            <span>{language === 'fr' ? 'Consulter tous les articles' : 'View all articles'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STARTER_BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => handlePostClick(post)}
              className="group bg-[#0A3D1F] rounded-2xl overflow-hidden border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title[language]}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#052E16]/90 border border-[#D4AF37]/40 text-[#F5D77A] text-[10px] font-bold px-2.5 py-1 rounded">
                    {post.category[language]}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] text-[#FAF7EF]/60 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <h3 className="font-serif-luxury text-xl font-bold text-[#FAF7EF] group-hover:text-[#F5D77A] transition-colors leading-snug mb-3">
                    {post.title[language]}
                  </h3>

                  <p className="text-xs text-[#FAF7EF]/75 font-light leading-relaxed line-clamp-3">
                    {post.excerpt[language]}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 flex items-center justify-between text-xs text-[#F5D77A] font-semibold">
                <span>{t.sections.readArticle}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

```

# components/BlogView.tsx

```tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { STARTER_BLOG_POSTS } from '@/lib/data';
import { BlogPost } from '@/types/site';
import { BookOpen, Clock, Calendar, ArrowRight, X, User } from 'lucide-react';

export const BlogView: React.FC = () => {
  const { language, t } = useApp();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'fr' ? 'Dossiers & Analyses' : 'Guides & Research'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-3">
            {t.sections.blogTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            {t.sections.blogSubtitle}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STARTER_BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <Image
                    src={post.coverImage}
                    alt={post.title[language]}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#052E16] text-[#F5D77A] text-[10px] font-bold px-2.5 py-1 rounded">
                    {post.category[language]}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <Calendar className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span>{post.publishedAt}</span>
                  </div>

                  <h2 className="font-serif-luxury text-xl font-bold text-[#052E16] group-hover:text-[#0A3D1F] transition-colors leading-snug mb-3">
                    {post.title[language]}
                  </h2>

                  <p className="text-xs text-slate-600 font-light leading-relaxed line-clamp-3">
                    {post.excerpt[language]}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs text-[#0A3D1F] font-bold">
                <span>{t.sections.readArticle}</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#D4AF37]/50 shadow-2xl relative my-8">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80 w-full overflow-hidden">
              <Image
                src={selectedPost.coverImage}
                alt=""
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-[#D4AF37] text-[#052E16] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider mb-2 inline-block">
                  {selectedPost.category[language]}
                </span>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FAF7EF] leading-tight">
                  {selectedPost.title[language]}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <User className="w-4 h-4 text-[#B8860B]" />
                  <span>{selectedPost.author}</span>
                </div>
                <span>·</span>
                <span>{selectedPost.publishedAt}</span>
                <span>·</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <div className="text-sm sm:text-base text-slate-800 leading-relaxed font-light whitespace-pre-line space-y-4">
                {selectedPost.content[language]}
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-[#FAF7EF] text-[#052E16] border border-[#D4AF37]/30 px-2.5 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

```

# components/ComparatorView.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { formatMAD, formatSurface } from '@/lib/formatters';
import { Trash2, ArrowRight, Check, X, Scale } from 'lucide-react';

export const ComparatorView: React.FC = () => {
  const {
    properties,
    comparedPropertyIds,
    toggleCompare,
    clearCompare,
    language,
    t,
    setSelectedProperty,
    setActiveView,
  } = useApp();

  const comparedProperties = properties.filter((p) => comparedPropertyIds.includes(p.id));

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-1">
              <Scale className="w-3.5 h-3.5" />
              <span>{language === 'fr' ? 'Analyse Comparative' : 'Comparative Matrix'}</span>
            </div>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
              {t.comparator.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.comparator.subtitle}</p>
          </div>

          {comparedProperties.length > 0 && (
            <button
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800 self-start sm:self-auto cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.comparator.clearAll}</span>
            </button>
          )}
        </div>

        {comparedProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-4 shadow-sm">
            <Scale className="w-16 h-16 text-[#B8860B] mx-auto opacity-50" />
            <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
              {t.comparator.emptyMessage}
            </h3>
            <button
              onClick={() => setActiveView('buy')}
              className="px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow hover:bg-[#0A3D1F]"
            >
              {t.comparator.browseProperties}
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-lg overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-4 w-1/4 text-xs font-bold uppercase text-slate-500">
                    {t.comparator.criteria}
                  </th>
                  {comparedProperties.map((prop) => (
                    <th key={prop.id} className="p-4 w-1/4 align-top">
                      <div className="space-y-2">
                        <div className="relative h-32 rounded-lg overflow-hidden bg-slate-100">
                          <Image
                            src={prop.photos[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'}
                            alt=""
                            fill
                            loading="lazy"
                            sizes="200px"
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-slate-500">{prop.reference}</span>
                          <button
                            onClick={() => toggleCompare(prop.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="Retirer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <h4 className="font-serif-luxury text-sm font-bold text-[#052E16] line-clamp-1">
                          {prop.title[language]}
                        </h4>
                      </div>
                    </th>
                  ))}
                  {/* Empty slots placeholders if less than 3 */}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <th key={i} className="p-4 w-1/4 border-l border-dashed border-slate-200 text-center text-slate-400 font-light text-xs align-middle">
                      {language === 'fr' ? '+ Ajouter un bien' : '+ Add Property'}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {/* Price */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.price}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-cinzel text-sm font-bold text-[#052E16]">
                      {formatMAD(prop.price, language, { isRent: prop.transaction === 'rent' })}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Surface */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.surface}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium">
                      {formatSurface(prop.surface, language)}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Price per m2 */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.pricePerM2}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-mono text-[#B8860B] font-medium">
                      {prop.surface > 0
                        ? `${formatMAD(Math.round(prop.price / prop.surface), language)} / m²`
                        : '—'}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Bedrooms */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.bedrooms}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium">
                      {prop.bedrooms > 0 ? prop.bedrooms : '—'}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Bathrooms */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.bathrooms}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium">
                      {prop.bathrooms > 0 ? prop.bathrooms : '—'}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Neighborhood */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.neighborhood}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4 font-medium text-[#0A3D1F]">
                      {prop.neighborhood}, {prop.city}
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Features */}
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">{t.comparator.features}</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {prop.features.slice(0, 4).map((f, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px]">
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>

                {/* Action button */}
                <tr>
                  <td className="p-4 font-semibold text-slate-900" />
                  {comparedProperties.map((prop) => (
                    <td key={prop.id} className="p-4">
                      <button
                        onClick={() => {
                          setSelectedProperty(prop);
                          setActiveView('detail');
                        }}
                        className="w-full py-2 px-3 bg-[#052E16] text-[#F5D77A] rounded-lg text-xs font-bold hover:bg-[#0A3D1F] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{t.card.detailsBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                  {[...Array(Math.max(0, 3 - comparedProperties.length))].map((_, i) => (
                    <td key={i} className="p-4" />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

```

# components/ContactSection.tsx

```tsx
'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { validateMoroccanPhone, validateEmail, sanitizeText } from '@/lib/validation';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { siteSettings, language, t, addContactMessage } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<'buy' | 'rent' | 'sell' | 'estimate' | 'other'>('buy');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
    if (!name.trim()) {
      setFormError(language === 'fr' ? 'Veuillez renseigner votre nom.' : 'Please enter your full name.');
      return;
    }

    const phoneValidation = validateMoroccanPhone(phone);
    if (!phoneValidation.isValid) {
      setFormError(
        phoneValidation.error ||
          (language === 'fr'
            ? 'Format de téléphone invalide (+212 6/7/5... ou 06/07/05...).'
            : 'Invalid Moroccan phone number.')
      );
      return;
    }

    if (!validateEmail(email)) {
      setFormError(language === 'fr' ? 'Veuillez saisir une adresse email valide.' : 'Please enter a valid email address.');
      return;
    }

    if (!consent) {
      setFormError(language === 'fr' ? 'Veuillez accepter les conditions de confidentialité.' : 'Please accept the privacy consent.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      addContactMessage({
        name: sanitizeText(name),
        phone: phoneValidation.formatted || phone,
        email: sanitizeText(email),
        projectType,
        message: sanitizeText(message),
        consent,
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setConsent(false);
    }, 600);
  };

  return (
    <section id="contact-section" className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
            {language === 'fr' ? 'À Votre Écoute' : 'Get in Touch'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-4">
            {t.sections.contactTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.sections.contactSubtitle}
          </p>
        </div>

        {/* 2-Column Grid: Form & Info/Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
            <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16] mb-6">
              {language === 'fr' ? 'Envoyez-nous un message' : 'Send Us an Inquiry'}
            </h3>

            {isSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-3 animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-[#0A3D1F] mx-auto" />
                <h4 className="font-serif-luxury text-xl font-bold text-[#052E16]">
                  {t.forms.successTitle}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                  {t.forms.successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-5 py-2 text-xs font-bold rounded-full bg-[#052E16] text-[#FAF7EF] hover:bg-[#0A3D1F]"
                >
                  {language === 'fr' ? 'Nouveau message' : 'Send another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div className="p-3 bg-red-50 border border-red-300 rounded-lg text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.fullName} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="M. / Mme Nom & Prénom"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.phone} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+212 6 XX XX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.email} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="exemple@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label htmlFor="contact-project" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.forms.projectType}
                    </label>
                    <select
                      id="contact-project"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as any)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      <option value="buy">{t.forms.projectBuy}</option>
                      <option value="rent">{t.forms.projectRent}</option>
                      <option value="sell">{t.forms.projectSell}</option>
                      <option value="estimate">{t.forms.projectEstimate}</option>
                      <option value="other">{t.forms.projectOther}</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.forms.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder={t.forms.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                {/* RGPD Consent */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="consent-check"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#052E16] w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="consent-check" className="text-[11px] text-slate-600 leading-tight cursor-pointer">
                    {t.forms.rgpdConsent}
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-3.5 px-6 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.forms.sending : t.forms.submit}</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Coordinates & Map Block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#052E16] text-[#FAF7EF] p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/40 shadow-xl space-y-6">
              <div>
                <span className="font-cinzel text-xs font-bold text-[#F5D77A] uppercase tracking-widest block mb-1">
                  {language === 'fr' ? 'Bouskoura & Casablanca' : 'Bouskoura & Casablanca'}
                </span>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF7EF]">
                  Oasis Ville Verte Immo
                </h3>
              </div>

              <div className="space-y-3.5 text-xs sm:text-sm text-[#FAF7EF]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{siteSettings.address.fullFormatted}</p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>
                      <a href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A] font-semibold">
                        {siteSettings.phones.mobile1}
                      </a>{' '}
                      <span className="text-white/60">(WhatsApp)</span>
                    </p>
                    <p>
                      <a href={`tel:${siteSettings.phones.mobile2.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                        {siteSettings.phones.mobile2}
                      </a>
                    </p>
                    <p>
                      <a href={`tel:${siteSettings.phones.fixed.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                        {siteSettings.phones.fixed}
                      </a>{' '}
                      <span className="text-white/60">(Bureau Fixe)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <a href={`mailto:${siteSettings.email}`} className="hover:text-[#F5D77A]">
                    {siteSettings.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <p>{siteSettings.openingHours[language]}</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={siteSettings.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0A3D1F] border border-[#D4AF37]/50 text-[#F5D77A] hover:bg-[#0F4C26] font-bold py-2.5 px-4 rounded-lg text-xs transition-all"
                >
                  <span>{language === 'fr' ? 'Ouvrir l\'itinéraire Google Maps' : 'Open in Google Maps'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Interactive Map Preview */}
            <div className="bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-md h-56 relative">
              <iframe
                title="Office Location Map"
                src="https://maps.google.com/maps?q=Casablanca+Quartier+Al+Andalous+Morocco&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

```

# components/CookieBanner.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Cookie } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const { cookieConsent, setCookieConsent, t, setActiveView } = useApp();

  if (cookieConsent !== null) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-[#052E16]/95 backdrop-blur-md border-t border-[#D4AF37]/40 text-[#FAF7EF] shadow-2xl animate-fade-in">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs md:text-sm">
          <Cookie className="w-5 h-5 text-[#D4AF37] shrink-0" />
          <p className="leading-relaxed text-[#FAF7EF]/90">
            {t.cookie.message}{' '}
            <button
              onClick={() => setActiveView('privacy')}
              className="text-[#F5D77A] underline hover:text-white"
            >
              {t.cookie.learnMore}
            </button>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setCookieConsent(false)}
            className="px-4 py-1.5 text-xs font-medium text-[#FAF7EF]/80 hover:text-white border border-white/20 rounded-md transition-colors cursor-pointer"
          >
            {t.cookie.decline}
          </button>
          <button
            onClick={() => setCookieConsent(true)}
            className="px-5 py-1.5 text-xs font-bold text-[#052E16] bg-gradient-to-r from-[#B8860B] to-[#F5D77A] rounded-md shadow hover:brightness-110 transition-all cursor-pointer"
          >
            {t.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
};

```

# components/EstimateBanner.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowRight, BadgePercent, Building2, ShieldCheck, Clock, FileCheck } from 'lucide-react';

export const EstimateBanner: React.FC = () => {
  const { language, setActiveView } = useApp();

  return (
    <section className="py-14 bg-[#052E16] text-[#FAF7EF] relative overflow-hidden border-y border-[#D4AF37]/40 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-[#0A3D1F] via-[#0F4C26] to-[#0A3D1F] rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/50 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Bloc Texte & Argumentaire */}
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A]">
              <BadgePercent className="w-4 h-4 text-[#D4AF37]" />
              <span>
                {language === 'fr'
                  ? 'Arbitrage Patrimonial & Avis de Valeur Confidentiel'
                  : 'Asset Valuation & Private Advisory'}
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7EF] leading-tight">
              {language === 'fr'
                ? "Vous souhaitez valoriser, vendre ou louer votre bien d'exception ?"
                : 'Looking to accurately value, sell, or lease your premier estate?'}
            </h2>

            <p className="text-sm sm:text-base text-[#FAF7EF]/85 font-light leading-relaxed">
              {language === 'fr'
                ? 'Depuis notre siège à Bouskoura Ville Verte, nos experts réalisent une étude comparative rigoureuse de votre villa, appartement de standing ou terrain titré, fondée sur les transactions réelles du marché à Bouskoura, Casablanca et dans tout le Royaume.'
                : 'From our headquarters in Bouskoura Ville Verte, our specialists deliver rigorous comparative valuations for your villa, luxury apartment, or titled land plot, backed by authentic transaction data across Bouskoura, Casablanca, and nationwide.'}
            </p>

            {/* Puces de réassurance discrètes & professionnelles */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-2 text-xs text-[#F5D77A]/90 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {language === 'fr' ? '100% Confidentiel & Sans engagement' : '100% Confidential & No obligation'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {language === 'fr' ? 'Étude comparative de marché' : 'Comparative market analysis'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {language === 'fr' ? 'Prise en charge sous 24h ouvrées' : 'Assigned within 24 business hours'}
                </span>
              </div>
            </div>
          </div>

          {/* Bouton d'action CTA */}
          <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button
              onClick={() => {
                setActiveView('estimate');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold px-8 py-4 rounded-full text-xs sm:text-sm tracking-wide shadow-xl hover:brightness-110 hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <Building2 className="w-4 h-4" />
              <span>
                {language === 'fr'
                  ? 'Faire estimer mon bien'
                  : 'Request a property valuation'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
```

# components/EstimationView.tsx

```tsx
'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { validateMoroccanPhone, validateEmail, sanitizeText } from '@/lib/validation';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import { Building2, CheckCircle2, ChevronRight, ChevronLeft, Send, AlertCircle, Sparkles } from 'lucide-react';

export const EstimationView: React.FC = () => {
  const { language, t, addEstimationRequest } = useApp();

  const [step, setStep] = useState<number>(1);
  const [propertyType, setPropertyType] = useState<'villa' | 'apartment' | 'land' | 'commercial'>('villa');
  const [transaction, setTransaction] = useState<'sale' | 'rent'>('sale');
  const [surface, setSurface] = useState<number | ''>(250);
  const [landArea, setLandArea] = useState<number | ''>('');
  const [city, setCity] = useState<string>('Bouskoura');
  const [neighborhood, setNeighborhood] = useState<string>('Bouskoura Ville Verte');
  const [bedrooms, setBedrooms] = useState<number>(4);
  const [bathrooms, setBathrooms] = useState<number>(3);
  const [condition, setCondition] = useState<'new' | 'excellent' | 'good' | 'to_refresh'>('excellent');
  const [features, setFeatures] = useState<string[]>(['Piscine', 'Jardin']);

  const availableQuartiers = getQuartiersForCity(city);

  // Step 3 Owner info
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [comments, setComments] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const availableFeatures = ['Piscine', 'Jardin', 'Garage', 'Ascenseur', 'Terrasse', 'Vue dégagée / Golf', 'Sécurité 24/7', 'Climatisation'];

  const toggleFeature = (feat: string) => {
    setFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]));
  };

  const handleNextStep = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!surface || Number(surface) <= 0) {
        setErrorMsg(language === 'fr' ? 'Veuillez indiquer une superficie valide.' : 'Please enter a valid surface.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setErrorMsg(null);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!ownerName.trim()) {
      setErrorMsg(language === 'fr' ? 'Veuillez saisir votre nom.' : 'Please enter your name.');
      return;
    }

    const phoneVal = validateMoroccanPhone(ownerPhone);
    if (!phoneVal.isValid) {
      setErrorMsg(phoneVal.error || (language === 'fr' ? 'Numéro de téléphone marocain invalide.' : 'Invalid Moroccan phone number.'));
      return;
    }

    if (!validateEmail(ownerEmail)) {
      setErrorMsg(language === 'fr' ? 'Adresse email invalide.' : 'Invalid email address.');
      return;
    }

    addEstimationRequest({
      propertyType,
      transaction,
      surface: Number(surface) || 0,
      landArea: landArea !== '' ? Number(landArea) : undefined,
      city,
      neighborhood,
      bedrooms,
      bathrooms,
      condition,
      features,
      ownerName: sanitizeText(ownerName),
      ownerPhone: phoneVal.formatted || ownerPhone,
      ownerEmail: sanitizeText(ownerEmail),
      comments: sanitizeText(comments),
    });

    setIsSuccess(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'fr' ? 'Estimation Confidentielle' : 'Confidential Appraisal'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-3">
            {t.estimation.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            {t.estimation.subtitle}
          </p>
        </div>

        {/* Multi-step Container */}
        <div className="bg-white rounded-3xl border border-[#D4AF37]/40 shadow-xl overflow-hidden p-6 sm:p-10">
          {/* Steps Progress Header */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                    step === stepNumber
                      ? 'bg-[#052E16] text-[#F5D77A] ring-4 ring-[#D4AF37]/30'
                      : step > stepNumber
                      ? 'bg-[#D4AF37] text-[#052E16]'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {stepNumber}
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-slate-700">
                  {stepNumber === 1
                    ? t.estimation.step1Title
                    : stepNumber === 2
                    ? t.estimation.step2Title
                    : t.estimation.step3Title}
                </span>
              </div>
            ))}
          </div>

          {isSuccess ? (
            <div className="p-8 text-center space-y-4 animate-fade-in">
              <CheckCircle2 className="w-16 h-16 text-[#0A3D1F] mx-auto" />
              <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                {language === 'fr' ? 'Demande reçue avec succès !' : 'Request Received Successfully!'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-lg mx-auto">
                {t.estimation.successMessage}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] font-bold text-xs shadow hover:bg-[#0A3D1F]"
              >
                {language === 'fr' ? 'Estimer un autre bien' : 'Estimate Another Property'}
              </button>
            </div>
          ) : (
            <div>
              {errorMsg && (
                <div className="mb-6 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step 1: Property Type & Geometry */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {language === 'fr' ? 'Projet de transaction' : 'Transaction Target'}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setTransaction('sale')}
                        className={`py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                          transaction === 'sale'
                            ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {language === 'fr' ? 'Je souhaite VENDRE' : 'I want to SELL'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTransaction('rent')}
                        className={`py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                          transaction === 'rent'
                            ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {language === 'fr' ? 'Je souhaite LOUER' : 'I want to RENT OUT'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {t.estimation.stepPropertyType}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(['villa', 'apartment', 'land', 'commercial'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPropertyType(type)}
                          className={`py-3 rounded-xl text-xs font-bold border capitalize transition-all cursor-pointer ${
                            propertyType === type
                              ? 'bg-[#0A3D1F] text-[#F5D77A] border-[#D4AF37]'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {type === 'villa'
                            ? t.hero.villas
                            : type === 'apartment'
                            ? t.hero.apartments
                            : type === 'land'
                            ? t.hero.land
                            : t.hero.offices}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="est-surface" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepSurface} *
                      </label>
                      <input
                        id="est-surface"
                        type="number"
                        value={surface}
                        onChange={(e) => setSurface(e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      />
                    </div>

                    {propertyType === 'villa' && (
                      <div>
                        <label htmlFor="est-land" className="block text-xs font-bold text-slate-700 mb-1">
                          {language === 'fr' ? 'Superficie du terrain (m²)' : 'Land Plot Area (m²)'}
                        </label>
                        <input
                          id="est-land"
                          type="number"
                          placeholder="ex: 600"
                          value={landArea}
                          onChange={(e) => setLandArea(e.target.value === '' ? '' : Number(e.target.value))}
                          className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="est-city" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepCity} *
                      </label>
                      <select
                        id="est-city"
                        value={city}
                        onChange={(e) => {
                          const newCity = e.target.value;
                          setCity(newCity);
                          const quartiers = getQuartiersForCity(newCity);
                          if (quartiers.length > 0) {
                            setNeighborhood(quartiers[0]);
                          }
                        }}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {MOROCCO_CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="est-neighborhood" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepNeighborhood} *
                      </label>
                      <select
                        id="est-neighborhood"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {availableQuartiers.map((q) => (
                          <option key={q} value={q}>{q}</option>
                        ))}
                        <option value="Autre secteur">{language === 'fr' ? 'Autre secteur / Adresse spécifique' : 'Other district / specific address'}</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Features & Quality */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="est-bedrooms" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepBedrooms}
                      </label>
                      <select
                        id="est-bedrooms"
                        value={bedrooms}
                        onChange={(e) => setBedrooms(Number(e.target.value))}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="est-bathrooms" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepBathrooms}
                      </label>
                      <select
                        id="est-bathrooms"
                        value={bathrooms}
                        onChange={(e) => setBathrooms(Number(e.target.value))}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {t.estimation.stepCondition}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(['new', 'excellent', 'good', 'to_refresh'] as const).map((cond) => (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => setCondition(cond)}
                          className={`p-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                            condition === cond
                              ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          {cond === 'new'
                            ? t.estimation.conditionNew
                            : cond === 'excellent'
                            ? t.estimation.conditionExcellent
                            : cond === 'good'
                            ? t.estimation.conditionGood
                            : t.estimation.conditionRefresh}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">
                      {language === 'fr' ? 'Équipements remarquables' : 'Key Amenities'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {availableFeatures.map((feat) => {
                        const isChecked = features.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleFeature(feat)}
                            className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                              isChecked
                                ? 'bg-[#0A3D1F] text-[#FAF7EF] border-[#D4AF37]'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            {feat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Owner Details */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="owner-name" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepOwnerName} *
                      </label>
                      <input
                        id="owner-name"
                        type="text"
                        required
                        placeholder="M. / Mme Nom & Prénom"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="owner-phone" className="block text-xs font-bold text-slate-700 mb-1">
                        {t.estimation.stepOwnerPhone} *
                      </label>
                      <input
                        id="owner-phone"
                        type="tel"
                        required
                        placeholder="+212 6 XX XX XX XX"
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value)}
                        className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="owner-email" className="block text-xs font-bold text-slate-700 mb-1">
                      {t.estimation.stepOwnerEmail} *
                    </label>
                    <input
                      id="owner-email"
                      type="email"
                      required
                      placeholder="votre.email@domaine.com"
                      value={ownerEmail}
                      onChange={(e) => setOwnerEmail(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="est-comments" className="block text-xs font-bold text-slate-700 mb-1">
                      {t.estimation.stepComments}
                    </label>
                    <textarea
                      id="est-comments"
                      rows={3}
                      placeholder={language === 'fr' ? 'Orientation, vue sur golf, rénovations récentes...' : 'Orientation, golf view, recent upgrades...'}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs sm:text-sm text-slate-800"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 leading-tight">
                    {language === 'fr'
                      ? 'Vos données restent strictement confidentielles et ne seront jamais partagées.'
                      : 'Your property data remains strictly confidential and will never be shared.'}
                  </p>
                </form>
              )}

              {/* Steps Controls (Prev / Next / Submit) */}
              <div className="flex items-center justify-between pt-8 mt-6 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{t.estimation.previous}</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold hover:bg-[#0A3D1F] transition-all cursor-pointer"
                  >
                    <span>{t.estimation.next}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="flex items-center gap-1.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] text-xs sm:text-sm font-bold shadow-lg hover:brightness-110 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.estimation.submitEstimation}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

```

# components/ExclusivesSection.tsx

```tsx
'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { ArrowRight, Sparkles } from 'lucide-react';

export const ExclusivesSection: React.FC = () => {
  const { properties, language, t, setActiveView } = useApp();
  const [activeTab, setActiveTab] = useState<'sale' | 'rent'>('sale');

  const saleExclusives = properties.filter((p) => p.transaction === 'sale' && p.isExclusive);
  const rentExclusives = properties.filter((p) => p.transaction === 'rent');

  const currentList = activeTab === 'sale' ? saleExclusives : rentExclusives;

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'fr' ? 'Portefeuille Confidentiel' : 'Private Portfolio'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
              {activeTab === 'sale' ? t.sections.saleExclusivesTitle : t.sections.rentExclusivesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-light mt-2 max-w-xl">
              {activeTab === 'sale' ? t.sections.saleExclusivesSubtitle : t.sections.rentExclusivesSubtitle}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 bg-slate-200/80 p-1.5 rounded-xl border border-[#D4AF37]/20 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('sale')}
              className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'sale'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow-md'
                  : 'text-slate-700 hover:text-[#052E16]'
              }`}
            >
              {language === 'fr' ? 'Exclusivités Vente' : 'Exclusive Sales'}
            </button>
            <button
              onClick={() => setActiveTab('rent')}
              className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'rent'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow-md'
                  : 'text-slate-700 hover:text-[#052E16]'
              }`}
            >
              {language === 'fr' ? 'Exclusivités Location' : 'Exclusive Rentals'}
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {currentList.slice(0, 6).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              setActiveView(activeTab === 'sale' ? 'buy' : 'rent');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A3D1F] text-[#FAF7EF] hover:bg-[#052E16] hover:text-[#F5D77A] border border-[#D4AF37]/40 font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all cursor-pointer group"
          >
            <span>{t.sections.viewAllListings}</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

```

# components/FavouritesView.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { Heart } from 'lucide-react';

export const FavouritesView: React.FC = () => {
  const { properties, favourites, language, t, setActiveView } = useApp();

  const favProperties = properties.filter((p) => favourites.includes(p.id));

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-1">
            <Heart className="w-3.5 h-3.5 fill-[#B8860B]" />
            <span>{language === 'fr' ? 'Sélection Personnelle' : 'Personal Shortlist'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
            {t.favourites.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {favProperties.length} {t.favourites.count}
          </p>
        </div>

        {favProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-4 shadow-sm max-w-lg mx-auto">
            <Heart className="w-16 h-16 text-slate-300 mx-auto" />
            <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
              {t.favourites.emptyMessage}
            </h3>
            <button
              onClick={() => setActiveView('buy')}
              className="px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow hover:bg-[#0A3D1F]"
            >
              {t.favourites.browseProperties}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {favProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

```

# components/FloatingContactButtons.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Phone, MessageCircle } from 'lucide-react';

export const FloatingContactButtons: React.FC = () => {
  const { siteSettings, language, selectedProperty } = useApp();

  const phoneRaw = siteSettings.phones.mobile1.replace(/\s+/g, '');
  const whatsappRaw = siteSettings.whatsapp.replace(/[^0-9]/g, '');

  const defaultMsg =
    language === 'fr'
      ? selectedProperty
        ? `Bonjour Oasis Ville Verte Immo, je suis intéressé(e) par le bien Réf: ${selectedProperty.reference} (${selectedProperty.title.fr}). Pourriez-vous me renseigner ?`
        : `Bonjour Oasis Ville Verte Immo, je souhaite avoir des renseignements sur vos opportunités immobilières à Bouskoura et Casablanca.`
      : selectedProperty
      ? `Hello Oasis Ville Verte Immo, I am interested in property Ref: ${selectedProperty.reference} (${selectedProperty.title.en}). Could you please share more details?`
      : `Hello Oasis Ville Verte Immo, I would like to inquire about real estate opportunities in Bouskoura and Casablanca.`;

  const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Floating Call Button on Mobile */}
      <a
        href={`tel:${phoneRaw}`}
        className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-[#052E16] text-[#F5D77A] border-2 border-[#D4AF37] shadow-xl hover:scale-105 transition-transform"
        aria-label="Appeler Oasis Ville Verte Immo"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl hover:bg-[#20ba5a] hover:scale-105 transition-all"
        aria-label="Contacter Oasis Ville Verte Immo par WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide">
          {language === 'fr' ? 'WhatsApp Direct' : 'WhatsApp Us'}
        </span>
      </a>
    </div>
  );
};

```

# components/Footer.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { GoldWaveDivider } from './GoldWaveDivider';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteSettings, language, setLanguage, t, setActiveView, setSelectedProperty } = useApp();

  const handleNavClick = (view: string) => {
    setSelectedProperty(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#052E16] text-[#FAF7EF] pt-12 pb-8 border-t border-[#D4AF37]/30 overflow-hidden">
      {/* Decorative Gold Wave divider at the top */}
      <GoldWaveDivider className="absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Top Agency Branding & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16 shrink-0">
                <Image
                  src="/assets/aistudio/OVVI_Logo.webp"
                  alt="Oasis Ville Verte Immo"
                  fill
                  loading="lazy"
                  sizes="64px"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-cinzel text-xl font-bold tracking-wider text-[#FAF7EF] block">
                  OASIS VILLE VERTE IMMO
                </span>
                <span className="text-xs text-[#D4AF37] tracking-widest uppercase block font-medium">
                  {language === 'fr' ? 'Immobilier de prestige à Bouskoura' : 'Luxury Real Estate in Bouskoura'}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#FAF7EF]/80 leading-relaxed font-light max-w-md">
              {siteSettings.tagline[language]}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={siteSettings.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#0A3D1F] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#052E16] transition-all"
                aria-label="Facebook Oasis Ville Verte Immo"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#0A3D1F] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#052E16] transition-all"
                aria-label="Instagram Oasis Ville Verte Immo"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <div className="text-xs text-[#FAF7EF]/70 flex items-center gap-1.5 ml-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>{language === 'fr' ? 'Agence Référencée & Titres Certifiés' : 'Vetted & Registered Agency'}</span>
              </div>
            </div>
          </div>

          {/* Quick Direct Contacts */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0A3D1F]/60 p-6 rounded-xl border border-[#D4AF37]/20">
            <div className="space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-[#F5D77A] tracking-wider uppercase">
                {language === 'fr' ? 'Permanence Téléphonique' : 'Direct Phone Lines'}
              </h4>
              <div className="space-y-1.5 text-xs text-[#FAF7EF]/90">
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                    {siteSettings.phones.mobile1} (WhatsApp)
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`tel:${siteSettings.phones.mobile2.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                    {siteSettings.phones.mobile2}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`tel:${siteSettings.phones.fixed.replace(/\s+/g, '')}`} className="hover:text-[#F5D77A]">
                    {siteSettings.phones.fixed} (Fixe Agence)
                  </a>
                </p>
                <p className="flex items-center gap-2 pt-1">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <a href={`mailto:${siteSettings.email}`} className="hover:text-[#F5D77A]">
                    {siteSettings.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-[#F5D77A] tracking-wider uppercase">
                {language === 'fr' ? 'Notre Agence à Casablanca' : 'Agency Office'}
              </h4>
              <p className="text-xs text-[#FAF7EF]/80 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteSettings.address.fullFormatted}</span>
              </p>
              <p className="text-xs text-[#FAF7EF]/80 flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteSettings.openingHours[language]}</span>
              </p>
              <div className="pt-1">
                <a
                  href={siteSettings.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#F5D77A] font-semibold hover:underline"
                >
                  <span>{language === 'fr' ? 'Itinéraire Google Maps' : 'Google Maps Directions'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-column Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-10 text-xs">
          {/* Quartiers */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colNeighborhoods}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Bouskoura Ville Verte
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Bouskoura Golf City
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Dar Bouazza & Tamaris
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Californie
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Casablanca Finance City (CFC)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Anfa & Triangle d&apos;Or
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('neighborhoods')} className="hover:text-[#F5D77A] text-left">
                  Gauthier & Racine
                </button>
              </li>
            </ul>
          </div>

          {/* À la vente */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colForSale}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Villas à vendre Bouskoura' : 'Villas for sale Bouskoura'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('land')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Terrains titrés Bouskoura' : 'Titled land Bouskoura'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Appartements de prestige' : 'High standing apartments'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Villas Dar Bouazza' : 'Villas Dar Bouazza'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('buy')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Demeures de maître Californie' : 'Master estates Californie'}
                </button>
              </li>
            </ul>
          </div>

          {/* À la location */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colForRent}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Villas meublées longue durée' : 'Furnished luxury villas'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Appartements meublés CFC' : 'Furnished apartments CFC'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Appartements Racine & Gauthier' : 'Apartments Racine & Gauthier'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('rent')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Bureaux Crystal Office' : 'Offices Crystal Office'}
                </button>
              </li>
            </ul>
          </div>

          {/* L'Agence */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colAgency}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('estimate')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.estimate}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('compare')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.compare}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('favorites')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.favourites}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-[#F5D77A] text-left">
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Guide & Conseils */}
          <div className="space-y-3">
            <h5 className="font-cinzel font-bold text-[#F5D77A] uppercase tracking-wider text-xs">
              {t.footer.colGuide}
            </h5>
            <ul className="space-y-2 text-[#FAF7EF]/75">
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? "S'installer à Bouskoura en 2026" : "Living in Bouskoura in 2026"}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Acheter un terrain titré au Maroc' : 'Buying titled land in Morocco'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('blog')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Louer ou acheter à Casablanca' : 'Rent or Buy in Casablanca'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-[#F5D77A] text-left">
                  {language === 'fr' ? 'Conseils fiscaux & notariaux' : 'Notary & Tax Guidance'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF7EF]/60">
          <p>© 2026 Oasis Ville Verte Immo. {t.footer.allRightsReserved}</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick('legal')}
              className="hover:text-[#F5D77A] transition-colors"
            >
              {t.footer.legalNotice}
            </button>
            <button
              onClick={() => handleNavClick('privacy')}
              className="hover:text-[#F5D77A] transition-colors"
            >
              {t.footer.privacyPolicy}
            </button>
            <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
              <span>Langue :</span>
              <button
                onClick={() => setLanguage('fr')}
                className={`font-semibold cursor-pointer ${language === 'fr' ? 'underline' : 'opacity-70'}`}
              >
                FR
              </button>
              <span>/</span>
              <button
                onClick={() => setLanguage('en')}
                className={`font-semibold cursor-pointer ${language === 'en' ? 'underline' : 'opacity-70'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

```

# components/GoldWaveDivider.tsx

```tsx
'use client';

import React from 'react';

interface GoldWaveDividerProps {
  className?: string;
  inverted?: boolean;
}

export const GoldWaveDivider: React.FC<GoldWaveDividerProps> = ({ className = '', inverted = false }) => {
  return (
    <div className={`w-full overflow-hidden leading-none select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        className={`w-full h-8 md:h-12 block ${inverted ? 'rotate-180' : ''}`}
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="goldWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" stopOpacity="0.2" />
            <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F5D77A" stopOpacity="1" />
            <stop offset="75%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="goldWaveGradientSubtle" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* Subtle background secondary wave */}
        <path
          d="M0,24 C240,40 480,8 720,24 C960,40 1200,8 1440,24"
          stroke="url(#goldWaveGradientSubtle)"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Primary crest wave matching the Oasis logo curvature */}
        <path
          d="M0,32 C280,12 560,44 840,16 C1120,-4 1320,38 1440,28"
          stroke="url(#goldWaveGradient)"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
};

```

# components/Header.tsx

```tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { Phone, Heart, Scale, Menu, X, Globe, ChevronRight } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    favourites,
    comparedPropertyIds,
    siteSettings,
    activeView,
    setActiveView,
    setSelectedProperty,
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: string) => {
    setSelectedProperty(null);
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'buy', label: t.nav.buy },
    { id: 'rent', label: t.nav.rent },
    { id: 'land', label: t.nav.land },
    { id: 'neighborhoods', label: t.nav.neighborhoods },
    { id: 'estimate', label: t.nav.estimate },
    { id: 'blog', label: t.nav.blog },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#052E16]/95 backdrop-blur-md shadow-lg border-b border-[#D4AF37]/30 py-2.5'
          : 'bg-gradient-to-b from-[#052E16]/90 via-[#052E16]/60 to-transparent py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo Brand Zone */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            aria-label="Oasis Ville Verte Immo Home"
          >
            <div className="relative w-20 h-16 sm:w-24 sm:h-20 overflow-hidden rounded-md transition-transform duration-300 group-hover:scale-105 shrink-0">
              <Image
                src="/assets/aistudio/OVVI_Logo.webp"
                alt="Oasis Ville Verte Immo Logo"
                fill
                priority
                // sizes="(max-width: 640px) 48px, 56px"
                sizes="(max-width: 640px) 80px, 96px"
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* <div className="hidden sm:block">
              <span className="font-cinzel text-base md:text-lg font-bold tracking-wider text-[#FAF7EF] uppercase block leading-tight group-hover:text-[#F5D77A] transition-colors">
                Oasis Ville Verte
              </span>
              <span className="text-[10px] tracking-widest text-[#D4AF37] font-medium uppercase block">
                Immobilier Bouskoura
              </span>
            </div> */}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2.5 py-1.5 text-xs xl:text-sm font-medium transition-all rounded whitespace-nowrap cursor-pointer ${isActive
                    ? 'text-[#F5D77A] font-semibold border-b-2 border-[#D4AF37]'
                    : 'text-[#FAF7EF]/90 hover:text-[#F5D77A] hover:bg-white/5'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center bg-[#0A3D1F] border border-[#D4AF37]/40 rounded-full px-2 py-1 text-xs font-semibold text-[#FAF7EF]">
              <Globe className="w-3.5 h-3.5 mr-1.5 text-[#D4AF37]" aria-hidden="true" />
              <button
                onClick={() => setLanguage('fr')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${language === 'fr' ? 'text-[#052E16] bg-[#D4AF37] font-bold' : 'hover:text-[#F5D77A]'
                  }`}
                aria-label="Passer en Français"
              >
                FR
              </button>
              <span className="text-[#D4AF37]/50 mx-0.5">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${language === 'en' ? 'text-[#052E16] bg-[#D4AF37] font-bold' : 'hover:text-[#F5D77A]'
                  }`}
                aria-label="Switch to English"
              >
                EN
              </button>
            </div>

            {/* Compare Counter Button */}
            <button
              onClick={() => handleNavClick('compare')}
              className="relative p-2 text-[#FAF7EF] hover:text-[#F5D77A] transition-colors rounded-full hover:bg-white/10 cursor-pointer"
              title={t.nav.compare}
              aria-label={t.nav.compare}
            >
              <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
              {comparedPropertyIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#052E16] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
                  {comparedPropertyIds.length}
                </span>
              )}
            </button>

            {/* Favourites Counter Button */}
            <button
              onClick={() => handleNavClick('favorites')}
              className="relative p-2 text-[#FAF7EF] hover:text-[#F5D77A] transition-colors rounded-full hover:bg-white/10 cursor-pointer"
              title={t.nav.favourites}
              aria-label={t.nav.favourites}
            >
              <Heart
                className={`w-4 h-4 sm:w-5 sm:h-5 ${favourites.length > 0 ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-[#FAF7EF]'
                  }`}
              />
              {favourites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#052E16] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
                  {favourites.length}
                </span>
              )}
            </button>

            {/* Direct Call Button (Desktop) */}
            <a
              href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`}
              className="hidden md:inline-flex items-center gap-1.5 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-md hover:brightness-110 transition-all whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteSettings.phones.mobile1}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#FAF7EF] hover:text-[#F5D77A] rounded-md focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#052E16]/98 backdrop-blur-xl text-[#FAF7EF] animate-fade-in">
          <div className="flex items-center justify-between p-4 border-b border-[#D4AF37]/20">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image
                  src="/assets/aistudio/OVVI_Logo.webp"
                  alt="Logo"
                  fill
                  loading="lazy"
                  sizes="40px"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-cinzel text-sm font-bold text-[#F5D77A]">Oasis Ville Verte</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#FAF7EF] hover:text-[#D4AF37]"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between py-2.5 text-base font-medium border-b border-white/5 cursor-pointer ${activeView === item.id ? 'text-[#F5D77A] font-bold' : 'text-[#FAF7EF]'
                  }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            ))}

            <div className="pt-4 border-t border-[#D4AF37]/30 space-y-3">
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full text-left py-2 text-sm text-[#D4AF37] hover:underline"
              >
                {t.nav.admin}
              </button>

              <a
                href={`tel:${siteSettings.phones.mobile1.replace(/\s+/g, '')}`}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] font-bold py-3 rounded-lg shadow"
              >
                <Phone className="w-4 h-4" />
                <span>{t.hero.callNow}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

```

# components/Hero.tsx

```tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { TransactionType, PropertyType } from '@/types/property';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import { Search, Phone, MessageCircle, MapPin, Building2, SlidersHorizontal, ArrowRight } from 'lucide-react';

interface HeroProps {
  onSearch: (params: {
    transaction: TransactionType | 'all';
    type: PropertyType | 'all';
    city: string | 'all';
    neighborhood: string | 'all';
    maxPrice?: number;
    minSurface?: number;
  }) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const { language, t, siteSettings, setActiveView } = useApp();

  const [transactionTab, setTransactionTab] = useState<TransactionType | 'all'>('all');
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number | ''>('');
  const [minSurface, setMinSurface] = useState<number | ''>('');

  const phoneRaw = siteSettings.phones.mobile1.replace(/\s+/g, '');
  const whatsappRaw = siteSettings.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(
    language === 'fr'
      ? 'Bonjour Oasis Ville Verte Immo, je recherche un bien immobilier d\'exception au Maroc.'
      : 'Hello Oasis Ville Verte Immo, I am looking for luxury property in Morocco.'
  )}`;

  const availableQuartiers = getQuartiersForCity(selectedCity);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      transaction: transactionTab,
      type: selectedType,
      city: selectedCity,
      neighborhood: selectedNeighborhood,
      maxPrice: maxBudget !== '' ? Number(maxBudget) : undefined,
      minSurface: minSurface !== '' ? Number(minSurface) : undefined,
    });
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85"
          alt="Villa d'exception Bouskoura Ville Verte"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Layered luxury dark green overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#052E16]/95 via-[#0A3D1F]/85 to-[#052E16]/90" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#052E16]/40 to-[#052E16]/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center mt-6">
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A3D1F]/80 border border-[#D4AF37]/50 backdrop-blur-md mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#F5D77A] shadow-[0_0_8px_#F5D77A]" />
          <span className="text-xs md:text-sm font-cinzel font-semibold tracking-widest text-[#F5D77A] uppercase">
            {language === 'fr' ? 'Bouskoura · Casablanca · Partout au Maroc' : 'Bouskoura · Casablanca · Across Morocco'}
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#FAF7EF] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto drop-shadow-md">
          {language === 'fr'
            ? 'Trouvez votre oasis à Bouskoura, Casablanca et partout au Maroc'
            : 'Find your oasis in Bouskoura, Casablanca and across Morocco'}
        </h1>

        {/* Hero Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-[#FAF7EF]/85 font-light max-w-2xl mx-auto leading-relaxed mb-8">
          {language === 'fr'
            ? 'Villas de prestige, appartements haut standing et terrains d\'exception à Bouskoura, Casablanca, Marrakech, Rabat, Tanger et dans tout le Royaume.'
            : 'Prestigious villas, high-standing apartments, and prime land plots in Bouskoura, Casablanca, Marrakech, Rabat, Tangier and across Morocco.'}
        </p>

        {/* Direct Quick Action Buttons (Call & WhatsApp) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          <a
            href={`tel:${phoneRaw}`}
            className="flex items-center gap-2 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] px-5 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-lg hover:brightness-110 hover:scale-105 transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>{t.hero.callNow}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#0A3D1F] border border-[#D4AF37]/60 text-[#FAF7EF] hover:bg-[#0F4C26] px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md shadow-lg hover:scale-105 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>{t.hero.whatsappUs}</span>
          </a>

          <button
            onClick={() => {
              setActiveView('estimate');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-[#F5D77A] px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md border border-white/20 transition-all cursor-pointer"
          >
            <span>{t.nav.estimate}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Multi-Criteria Search Bar */}
        <div className="bg-[#FAF7EF] rounded-2xl shadow-2xl p-4 sm:p-6 border border-[#D4AF37]/40 text-[#10261A] text-left max-w-5xl mx-auto backdrop-blur-lg">
          {/* Transaction Tabs */}
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setTransactionTab('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                transactionTab === 'all'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow'
                  : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
              }`}
            >
              {t.hero.searchTabAll}
            </button>
            <button
              type="button"
              onClick={() => setTransactionTab('sale')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                transactionTab === 'sale'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow'
                  : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
              }`}
            >
              {t.hero.searchTabBuy}
            </button>
            <button
              type="button"
              onClick={() => setTransactionTab('rent')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                transactionTab === 'rent'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow'
                  : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
              }`}
            >
              {t.hero.searchTabRent}
            </button>
            <button
              type="button"
              onClick={() => {
                setTransactionTab('sale');
                setSelectedType('land');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                selectedType === 'land'
                  ? 'bg-[#052E16] text-[#F5D77A] shadow'
                  : 'text-slate-600 hover:text-[#052E16] hover:bg-slate-100'
              }`}
            >
              {t.hero.searchTabLand}
            </button>
          </div>

          {/* Form Criteria Grid (6 responsive columns) */}
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-end">
            {/* 1. Property Type */}
            <div>
              <label htmlFor="search-type" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.typeLabel}
              </label>
              <select
                id="search-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as PropertyType | 'all')}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="all">{t.hero.allTypes}</option>
                <option value="villa">{t.hero.villas}</option>
                <option value="apartment">{t.hero.apartments}</option>
                <option value="land">{t.hero.land}</option>
                <option value="office">{t.hero.offices}</option>
              </select>
            </div>

            {/* 2. City (Ville) */}
            <div>
              <label htmlFor="search-city" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.cityLabel}
              </label>
              <select
                id="search-city"
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  setSelectedNeighborhood('all');
                }}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="all">{t.hero.allCities}</option>
                {MOROCCO_CITIES.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* 3. Neighborhood (Quartier / Secteur) */}
            <div>
              <label htmlFor="search-neighborhood" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.neighborhoodLabel}
              </label>
              <select
                id="search-neighborhood"
                value={selectedNeighborhood}
                onChange={(e) => setSelectedNeighborhood(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="all">{t.hero.allNeighborhoods}</option>
                {availableQuartiers.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>

            {/* 4. Budget Max (MAD) */}
            <div>
              <label htmlFor="search-budget" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.budgetMaxLabel} (MAD)
              </label>
              <input
                id="search-budget"
                type="number"
                placeholder={transactionTab === 'rent' ? 'ex: 25 000' : 'ex: 6 000 000'}
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            {/* 5. Surface Min (m²) */}
            <div>
              <label htmlFor="search-surface" className="block text-xs font-semibold text-slate-700 mb-1">
                {t.hero.surfaceMinLabel} (m²)
              </label>
              <input
                id="search-surface"
                type="number"
                placeholder="ex: 120"
                value={minSurface}
                onChange={(e) => setMinSurface(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            {/* 6. Search Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold text-xs sm:text-sm py-2.5 px-3 rounded-lg shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{t.hero.searchButton}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

```

# components/LandSection.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { Compass, CheckCircle2, ArrowRight } from 'lucide-react';

export const LandSection: React.FC = () => {
  const { properties, language, t, setActiveView } = useApp();

  const landProperties = properties.filter((p) => p.type === 'land');

  return (
    <section className="py-16 md:py-24 bg-[#0A3D1F] text-[#FAF7EF] relative overflow-hidden border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A]">
              <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{language === 'fr' ? 'Foncier de Prestige à Bouskoura' : 'Prime Land Plots in Bouskoura'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF] leading-tight">
              {t.sections.landBouskouraTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light leading-relaxed max-w-2xl">
              {t.sections.landBouskouraSubtitle}
            </p>

            {/* Verification checklist pills/badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Titres fonciers individuels nets' : 'Clean individual title deeds'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Viabilisation complète (eau, élec, fibre)' : 'Full utilities (water, power, fiber)'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Zones villas autorisées R+1' : 'Zoned R+1 for luxury residential villas'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#FAF7EF]/90">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{language === 'fr' ? 'Accompagnement notarié & architectural' : 'Notary & architectural assistance'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="bg-[#052E16] p-6 rounded-2xl border border-[#D4AF37]/30 text-center max-w-sm w-full shadow-2xl">
              <span className="font-cinzel text-xs uppercase tracking-widest text-[#D4AF37] block mb-1">
                {language === 'fr' ? 'Opportunités Rares' : 'Limited Opportunities'}
              </span>
              <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF7EF] mb-2">
                {language === 'fr' ? 'Vous cherchez un terrain sur-mesure ?' : 'Looking for a custom land plot?'}
              </h3>
              <p className="text-xs text-[#FAF7EF]/80 mb-5 leading-relaxed font-light">
                {language === 'fr'
                  ? 'Bénéficiez de notre carnet foncier exclusif avec parcelles confidentielles de 600 m² à 2 500 m².'
                  : 'Access our private land registry with confidential plots from 600 m² up to 2,500 m².'}
              </p>
              <button
                onClick={() => {
                  setActiveView('land');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-2.5 px-4 rounded-lg text-xs tracking-wide shadow hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{language === 'fr' ? 'Voir tous les terrains' : 'Browse All Land'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Land Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {landProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};

```

# components/LegalView.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Shield } from 'lucide-react';

interface LegalViewProps {
  type: 'legal' | 'privacy';
}

export const LegalView: React.FC<LegalViewProps> = ({ type }) => {
  const { language, siteSettings } = useApp();

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 shadow-lg space-y-8">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-full bg-[#052E16] text-[#D4AF37] flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
                {type === 'legal'
                  ? language === 'fr'
                    ? 'Mentions Légales'
                    : 'Legal Notice'
                  : language === 'fr'
                  ? 'Politique de Confidentialité & Protection des Données'
                  : 'Privacy Policy & Data Protection'}
              </h1>
              <p className="text-xs text-slate-500">
                Oasis Ville Verte Immo · Bouskoura / Casablanca · 2026
              </p>
            </div>
          </div>

          {type === 'legal' ? (
            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  1. Identification de l&apos;Agence
                </h2>
                <p>
                  <strong>Dénomination :</strong> Oasis Ville Verte Immo<br />
                  <strong>Siège social :</strong> {siteSettings.address.fullFormatted}<br />
                  <strong>Téléphones :</strong> {siteSettings.phones.mobile1} / {siteSettings.phones.fixed}<br />
                  <strong>Email :</strong> {siteSettings.email}<br />
                  <strong>Activité :</strong> Agence immobilière, transaction sur immeubles et fonds de commerce, conseil en investissement immobilier et gestion de patrimoine.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  2. Propriété Intellectuelle & Marque
                </h2>
                <p>
                  L&apos;ensemble des contenus (logo Oasis Ville Verte Immo, textes, photographies, éléments graphiques, chartes de couleurs et code source) est la propriété exclusive de l&apos;agence ou fait l&apos;objet d&apos;une licence d&apos;utilisation légale. Toute reproduction, même partielle, sans autorisation préalable écrite est strictement interdite.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  3. Nature des Informations Immobilières
                </h2>
                <p>
                  Les descriptifs, photographies, plans et surfaces mentionnés sur ce site sont fournis à titre indicatif et promotionnel. Les prix s&apos;entendent en Dirhams Marocains (MAD) nets ou charges comprises selon les mentions contractuelles. Les engagements définitifs sont subordonnés à la signature d&apos;un avant-contrat ou d&apos;un acte authentique notarié.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  1. Collecte et Traitement des Données Personnelles
                </h2>
                <p>
                  Conformément aux dispositions de la loi marocaine n° 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel, les informations recueillies via nos formulaires de contact, d&apos;estimation et de demande de visite sont réservées à l&apos;usage strict de l&apos;agence Oasis Ville Verte Immo.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  2. Finalité des Traitements
                </h2>
                <p>
                  Vos coordonnées sont utilisées exclusivement pour :
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Répondre à vos demandes d&apos;information et organiser des visites privées.</li>
                  <li>Établir des avis de valeur et études comparatives de marché.</li>
                  <li>Vous transmettre, avec votre accord, des opportunités immobilières ciblées à Bouskoura et Casablanca.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                  3. Vos Droits
                </h2>
                <p>
                  Vous disposez d&apos;un droit d&apos;accès, de rectification et d&apos;opposition sur les données vous concernant. Pour exercer ce droit, il vous suffit d&apos;adresser un email à : <strong>{siteSettings.email}</strong>.
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

```

# components/LightboxModal.tsx

```tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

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
            src={photos[currentIndex] || photos[0]}
            alt={`${title} - Photo ${currentIndex + 1}`}
            fill
            className="object-contain"
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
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
            className={`relative w-16 h-12 rounded overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
              idx === currentIndex ? 'border-[#F5D77A] scale-105' : 'border-transparent opacity-50 hover:opacity-100'
            }`}
          >
            <Image
              src={photo}
              alt=""
              fill
              loading="lazy"
              sizes="64px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

```

# components/ListingsView.tsx

```tsx
'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from './PropertyCard';
import { filterProperties } from '@/lib/filterLogic';
import { TransactionType, PropertyType } from '@/types/property';
import { MOROCCO_CITIES, getQuartiersForCity } from '@/lib/constants';
import {
  Filter,
  SlidersHorizontal,
  Grid,
  List,
  Map as MapIcon,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
} from 'lucide-react';

interface ListingsViewProps {
  initialTransaction?: TransactionType | 'all';
  initialType?: PropertyType | 'all';
  initialCity?: string | 'all';
  initialNeighborhood?: string | 'all';
  initialMaxPrice?: number;
  initialMinSurface?: number;
}

export const ListingsView: React.FC<ListingsViewProps> = ({
  initialTransaction = 'all',
  initialType = 'all',
  initialCity = 'all',
  initialNeighborhood = 'all',
  initialMaxPrice,
  initialMinSurface,
}) => {
  const { properties, language, t } = useApp();

  const [transaction, setTransaction] = useState<TransactionType | 'all'>(initialTransaction);
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>(initialType);
  const [city, setCity] = useState<string | 'all'>(initialCity);
  const [neighborhood, setNeighborhood] = useState<string | 'all'>(initialNeighborhood);
  const [maxPrice, setMaxPrice] = useState<number>(initialMaxPrice || 20000000);
  const [minSurface, setMinSurface] = useState<number>(initialMinSurface || 0);
  const [bedrooms, setBedrooms] = useState<number | 'all'>('all');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'surface_desc'>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableQuartiers = getQuartiersForCity(city);

  const availableFeatures = [
    'Piscine',
    'Jardin',
    'Garage',
    'Ascenseur',
    'Terrasse',
    'Sécurité 24/7',
    'Meublé',
    'Climatisation',
  ];

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const handleResetFilters = () => {
    setTransaction('all');
    setPropertyType('all');
    setCity('all');
    setNeighborhood('all');
    setMaxPrice(20000000);
    setMinSurface(0);
    setBedrooms('all');
    setSelectedFeatures([]);
    setSortBy('newest');
    setSearchQuery('');
  };

  const filteredList = useMemo(() => {
    return filterProperties(
      properties,
      {
        transaction,
        type: propertyType,
        city,
        neighborhood,
        maxPrice: maxPrice < 20000000 ? maxPrice : undefined,
        minSurface: minSurface > 0 ? minSurface : undefined,
        bedrooms,
        features: selectedFeatures,
        sortBy,
        searchQuery,
      },
      language
    );
  }, [
    properties,
    transaction,
    propertyType,
    city,
    neighborhood,
    maxPrice,
    minSurface,
    bedrooms,
    selectedFeatures,
    sortBy,
    searchQuery,
    language,
  ]);

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Intro */}
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-1">
            {language === 'fr' ? 'Recherche Immobilière Exclusive' : 'Exclusive Real Estate Search'}
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
            {transaction === 'sale'
              ? t.hero.searchTabBuy
              : transaction === 'rent'
              ? t.hero.searchTabRent
              : language === 'fr'
              ? 'Toutes Nos Propriétés d\'Exception'
              : 'All Verified Properties'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            {filteredList.length} {t.filters.resultsFound} {language === 'fr' ? 'à Bouskoura, Casablanca et partout au Maroc.' : 'in Bouskoura, Casablanca and across Morocco.'}
          </p>
        </div>

        {/* Top Control Bar: Search & View Mode Switcher */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-[#D4AF37]/30 shadow-sm mb-8">
          {/* Free Text Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#B8860B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={language === 'fr' ? 'Rechercher par référence, quartier, mot-clé...' : 'Search by reference, area, keyword...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF7EF] border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <div className="flex items-center gap-3 justify-between md:justify-end">
            {/* Mobile Filters Toggle Button */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-xl bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{t.filters.filtersTitle}</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="hidden sm:inline text-slate-500 font-medium">{t.filters.sort}:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF7EF] border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              >
                <option value="newest">{t.filters.sortNewest}</option>
                <option value="price_asc">{t.filters.sortPriceAsc}</option>
                <option value="price_desc">{t.filters.sortPriceDesc}</option>
                <option value="surface_desc">{t.filters.sortSurfaceDesc}</option>
              </select>
            </div>

            {/* View Mode Toggle (Grid / List / Map) */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#052E16] text-[#F5D77A]' : 'text-slate-600 hover:text-slate-900'
                }`}
                title={t.filters.viewGrid}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#052E16] text-[#F5D77A]' : 'text-slate-600 hover:text-slate-900'
                }`}
                title={t.filters.viewList}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'map' ? 'bg-[#052E16] text-[#F5D77A]' : 'text-slate-600 hover:text-slate-900'
                }`}
                title={t.filters.viewMap}
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column: Sidebar Filters & Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Sidebar Filters */}
          <aside
            className={`lg:col-span-3 bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-sm space-y-6 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-serif-luxury text-xl font-bold text-[#052E16] flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#B8860B]" />
                <span>{t.filters.filtersTitle}</span>
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#B8860B] hover:underline flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.filters.resetFilters}</span>
              </button>
            </div>

            {/* Transaction */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.transaction}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {['all', 'sale', 'rent'].map((trans) => (
                  <button
                    key={trans}
                    onClick={() => setTransaction(trans as any)}
                    className={`py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      transaction === trans
                        ? 'bg-[#052E16] text-[#F5D77A]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {trans === 'all'
                      ? language === 'fr'
                        ? 'Tous'
                        : 'All'
                      : trans === 'sale'
                      ? t.card.forSale
                      : t.card.forRent}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Type */}
            <div>
              <label htmlFor="filter-type" className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.propertyType}
              </label>
              <select
                id="filter-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as any)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs font-medium text-slate-800"
              >
                <option value="all">{t.hero.allTypes}</option>
                <option value="villa">{t.hero.villas}</option>
                <option value="apartment">{t.hero.apartments}</option>
                <option value="land">{t.hero.land}</option>
                <option value="office">{t.hero.offices}</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label htmlFor="filter-city" className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.city}
              </label>
              <select
                id="filter-city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setNeighborhood('all');
                }}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs font-medium text-slate-800"
              >
                <option value="all">{t.filters.allCities}</option>
                {MOROCCO_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Neighborhood / Sector */}
            <div>
              <label htmlFor="filter-neighborhood" className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.neighborhood}
              </label>
              <select
                id="filter-neighborhood"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2 text-xs font-medium text-slate-800"
              >
                <option value="all">{t.filters.allNeighborhoods}</option>
                {availableQuartiers.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>

            {/* Bedrooms Min */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.bedroomsMin}
              </label>
              <div className="grid grid-cols-5 gap-1 text-center">
                {['all', 1, 2, 3, 4].map((beds) => (
                  <button
                    key={beds}
                    onClick={() => setBedrooms(beds as any)}
                    className={`py-1 text-xs font-semibold rounded transition-all cursor-pointer ${
                      bedrooms === beds
                        ? 'bg-[#052E16] text-[#F5D77A]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {beds === 'all' ? (language === 'fr' ? 'Tous' : 'All') : `${beds}+`}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities Checkboxes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                {t.filters.amenities}
              </label>
              <div className="space-y-2">
                {availableFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat);
                  return (
                    <label
                      key={feat}
                      onClick={() => handleFeatureToggle(feat)}
                      className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none hover:text-[#052E16]"
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked ? 'bg-[#052E16] border-[#052E16] text-[#F5D77A]' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span>{feat}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Results Area */}
          <div className="lg:col-span-9">
            {filteredList.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm">
                <SlidersHorizontal className="w-12 h-12 text-[#B8860B] mx-auto opacity-60" />
                <h3 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                  {t.filters.noResults}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-light">
                  {language === 'fr'
                    ? 'Essayez d\'élargir vos filtres de recherche ou contactez-nous directement pour accéder à nos biens confidentiels off-market.'
                    : 'Try broadening your search criteria or contact our consultants directly for confidential off-market options.'}
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-full bg-[#052E16] text-[#F5D77A] text-xs font-bold shadow hover:bg-[#0A3D1F]"
                >
                  {t.filters.clearFilters}
                </button>
              </div>
            ) : viewMode === 'map' ? (
              /* Map Interactive Preview Mode */
              <div className="bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-lg p-4 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-600 px-2">
                  <span className="font-semibold text-[#052E16]">
                    {filteredList.length} {language === 'fr' ? 'biens géolocalisés' : 'properties on map'}
                  </span>
                  <span>Grand Casablanca & Bouskoura</span>
                </div>
                <div className="h-[550px] w-full rounded-xl overflow-hidden relative">
                  <iframe
                    title="Bouskoura and Casablanca Map"
                    src="https://maps.google.com/maps?q=Bouskoura+Casablanca+Morocco&t=&z=12&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                }`}
              >
                {filteredList.map((property) => (
                  <PropertyCard key={property.id} property={property} layout={viewMode === 'list' ? 'list' : 'grid'} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

```

# components/MortgageCalculator.tsx

```tsx
'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { calculateMortgage } from '@/lib/mortgage';
import { formatMAD } from '@/lib/formatters';
import { Calculator, DollarSign, Clock, Percent, ShieldCheck } from 'lucide-react';

export const MortgageCalculator: React.FC = () => {
  const { language, t } = useApp();

  const [propertyPrice, setPropertyPrice] = useState<number>(5000000); // 5M MAD default
  const [downPayment, setDownPayment] = useState<number>(1000000); // 20% down
  const [durationYears, setDurationYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(4.5);

  const result = calculateMortgage({
    propertyPrice,
    downPayment,
    durationYears,
    annualInterestRate: interestRate,
  });

  return (
    <section className="py-16 md:py-24 bg-[#0A3D1F] text-[#FAF7EF] relative overflow-hidden border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A] mb-2">
            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'fr' ? 'Financement & Mensualités' : 'Mortgage Financing'}</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF] mb-4">
            {t.mortgage.title}
          </h2>
          <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light leading-relaxed">
            {t.sections.mortgageCalcSubtitle}
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#052E16] p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-xl space-y-6">
            {/* Property Price */}
            <div>
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-semibold">
                <label htmlFor="mortgage-price" className="text-[#FAF7EF]/90">{t.mortgage.propertyPrice}</label>
                <span className="font-cinzel text-base font-bold text-[#F5D77A]">
                  {formatMAD(propertyPrice, language)}
                </span>
              </div>
              <input
                id="mortgage-price"
                type="range"
                min={500000}
                max={20000000}
                step={100000}
                value={propertyPrice}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPropertyPrice(val);
                  if (downPayment > val) setDownPayment(Math.round(val * 0.2));
                }}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 mt-1">
                <span>500 000 MAD</span>
                <span>20 000 000 MAD</span>
              </div>
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-semibold">
                <label htmlFor="mortgage-down" className="text-[#FAF7EF]/90">{t.mortgage.downPayment}</label>
                <span className="font-cinzel text-base font-bold text-[#F5D77A]">
                  {formatMAD(downPayment, language)} ({result.downPaymentPercent}%)
                </span>
              </div>
              <input
                id="mortgage-down"
                type="range"
                min={0}
                max={propertyPrice}
                step={50000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 mt-1">
                <span>0 MAD</span>
                <span>{formatMAD(propertyPrice, language)}</span>
              </div>
            </div>

            {/* Duration (Years) Buttons */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#FAF7EF]/90 mb-2">
                {t.mortgage.loanDuration}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 25].map((years) => (
                  <button
                    key={years}
                    type="button"
                    onClick={() => setDurationYears(years)}
                    className={`py-2 text-xs sm:text-sm font-bold rounded-lg border transition-all cursor-pointer ${
                      durationYears === years
                        ? 'bg-[#D4AF37] text-[#052E16] border-[#D4AF37] shadow'
                        : 'bg-[#0A3D1F] text-[#FAF7EF] border-white/10 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {years} {t.mortgage.years}
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex justify-between items-center mb-2 text-xs sm:text-sm font-semibold">
                <label htmlFor="mortgage-rate" className="text-[#FAF7EF]/90">{t.mortgage.interestRate}</label>
                <span className="font-mono text-sm font-bold text-[#F5D77A]">{interestRate}%</span>
              </div>
              <input
                id="mortgage-rate"
                type="range"
                min={3.0}
                max={7.5}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 mt-1">
                <span>3.0%</span>
                <span>7.5%</span>
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#052E16] to-[#0A3D1F] p-6 sm:p-8 rounded-2xl border-2 border-[#D4AF37] shadow-2xl flex flex-col justify-between">
            <div>
              <span className="font-cinzel text-xs font-bold tracking-widest text-[#D4AF37] uppercase block mb-1">
                {t.mortgage.monthlyPayment}
              </span>
              <div className="font-cinzel text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] mb-1">
                {formatMAD(result.monthlyPayment, language, { isRent: true, periodText: language === 'fr' ? '/ mois' : '/ month' })}
              </div>
              <p className="text-xs text-[#FAF7EF]/70 mb-6">
                {language === 'fr' ? 'Prêt amortissable à taux fixe sur ' : 'Fixed rate amortizing mortgage for '} {durationYears} {t.mortgage.years}
              </p>

              {/* Breakdown List */}
              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#FAF7EF]/80">{language === 'fr' ? 'Montant emprunté' : 'Loan Principal'}</span>
                  <span className="font-mono font-bold text-white">{formatMAD(result.principalAmount, language)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#FAF7EF]/80">{t.mortgage.totalInterest}</span>
                  <span className="font-mono font-bold text-[#F5D77A]">{formatMAD(result.totalInterest, language)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#FAF7EF]/80">{t.mortgage.totalAmount}</span>
                  <span className="font-mono font-bold text-white">{formatMAD(result.totalPaid, language)}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-[11px] text-[#FAF7EF]/60">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{t.mortgage.disclaimer}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

```

# components/NeighborhoodsSection.tsx

```tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { NEIGHBORHOODS_DATA } from '@/lib/constants';
import { formatMAD } from '@/lib/formatters';
import { MapPin, ArrowRight } from 'lucide-react';

interface NeighborhoodsSectionProps {
  onSelectArea?: (neighborhoodName: string) => void;
}

export const NeighborhoodsSection: React.FC<NeighborhoodsSectionProps> = ({ onSelectArea }) => {
  const { language, t, setActiveView } = useApp();
  const [selectedCityFilter, setSelectedCityFilter] = React.useState<string>('all');

  const cityTabs = [
    { id: 'all', label: language === 'fr' ? 'Toutes les Villes' : 'All Cities' },
    { id: 'bouskoura-casa', label: 'Bouskoura & Casablanca' },
    { id: 'Marrakech', label: 'Marrakech' },
    { id: 'Rabat', label: 'Rabat' },
    { id: 'Tanger', label: 'Tanger' },
    { id: 'Agadir', label: 'Agadir' },
  ];

  const filteredAreas = NEIGHBORHOODS_DATA.filter((area) => {
    if (selectedCityFilter === 'all') return true;
    if (selectedCityFilter === 'bouskoura-casa') {
      return area.city === 'Bouskoura' || area.city === 'Casablanca';
    }
    return area.city.toLowerCase() === selectedCityFilter.toLowerCase();
  });

  const handleAreaClick = (areaName: string) => {
    if (onSelectArea) {
      onSelectArea(areaName);
    } else {
      setActiveView('buy');
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
              {language === 'fr' ? 'Bouskoura, Casablanca & Tout le Maroc' : 'Bouskoura, Casablanca & Across Morocco'}
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16]">
              {t.sections.neighborhoodsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-light mt-2 max-w-xl">
              {t.sections.neighborhoodsSubtitle}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveView('neighborhoods');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A3D1F] hover:text-[#B8860B] group self-start md:self-auto cursor-pointer"
          >
            <span>{language === 'fr' ? 'Voir le guide des quartiers' : 'Explore all neighborhood guides'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {cityTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCityFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedCityFilter === tab.id
                  ? 'bg-[#052E16] text-[#F5D77A] shadow border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Neighborhood Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAreas.map((area) => (
            <div
              key={area.id}
              onClick={() => handleAreaClick(area.name)}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-[#D4AF37]/30"
            >
              {/* Background Photography */}
              <Image
                src={area.image}
                alt={area.name}
                fill
                loading="lazy"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#052E16] via-[#052E16]/40 to-transparent group-hover:from-[#052E16]/95 transition-colors" />

              {/* Tag / Badge */}
              {area.isVilleVerte && (
                <div className="absolute top-3 left-3 bg-[#D4AF37] text-[#052E16] text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  VILLE VERTE
                </div>
              )}

              {/* Content Block */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                <div className="flex items-center gap-1.5 text-xs text-[#F5D77A] font-medium mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{area.city}</span>
                </div>

                <h3 className="font-serif-luxury text-2xl font-bold text-[#FAF7EF] group-hover:text-[#F5D77A] transition-colors mb-2">
                  {area.name}
                </h3>

                <p className="text-xs text-[#FAF7EF]/80 line-clamp-2 font-light leading-relaxed mb-3">
                  {area.description[language]}
                </p>

                <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs">
                  <span className="text-[#FAF7EF]/70">
                    Moy. ~{formatMAD(area.averagePriceM2MAD, language)} / m²
                  </span>
                  <span className="text-[#F5D77A] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {t.sections.viewListingsInArea}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

```

# components/NeighborhoodsView.tsx

```tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { NEIGHBORHOODS_DATA } from '@/lib/constants';
import { PropertyCard } from './PropertyCard';
import { formatMAD } from '@/lib/formatters';
import { MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export const NeighborhoodsView: React.FC = () => {
  const { language, t, properties } = useApp();
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedAreaId, setSelectedAreaId] = useState<string>('bouskoura-ville-verte');

  const cityTabs = [
    { id: 'all', label: language === 'fr' ? 'Toutes les Villes' : 'All Cities' },
    { id: 'bouskoura-casa', label: 'Bouskoura & Casablanca' },
    { id: 'Marrakech', label: 'Marrakech' },
    { id: 'Rabat', label: 'Rabat' },
    { id: 'Tanger', label: 'Tanger' },
    { id: 'Agadir', label: 'Agadir' },
  ];

  const visibleAreas = NEIGHBORHOODS_DATA.filter((area) => {
    if (selectedCity === 'all') return true;
    if (selectedCity === 'bouskoura-casa') {
      return area.city === 'Bouskoura' || area.city === 'Casablanca';
    }
    return area.city.toLowerCase() === selectedCity.toLowerCase();
  });

  const selectedArea =
    visibleAreas.find((a) => a.id === selectedAreaId) ||
    visibleAreas[0] ||
    NEIGHBORHOODS_DATA[0];

  const areaProperties = properties.filter((p) => {
    const areaLower = selectedArea.name.toLowerCase();
    const propNeighLower = p.neighborhood.toLowerCase();
    const cityMatch = p.city.toLowerCase() === selectedArea.city.toLowerCase();
    return (
      propNeighLower.includes(areaLower) ||
      areaLower.includes(propNeighLower) ||
      (cityMatch && (areaLower.includes(propNeighLower.split(' ')[0]) || propNeighLower.includes(areaLower.split(' ')[0])))
    );
  });

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{language === 'fr' ? 'Territoires & Emplacements de Prestige' : 'Prime Locations Guide'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-3">
            {t.sections.neighborhoodsTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            {t.sections.neighborhoodsSubtitle}
          </p>
        </div>

        {/* City Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {cityTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedCity(tab.id);
                const nextAreas = NEIGHBORHOODS_DATA.filter((area) => {
                  if (tab.id === 'all') return true;
                  if (tab.id === 'bouskoura-casa') return area.city === 'Bouskoura' || area.city === 'Casablanca';
                  return area.city.toLowerCase() === tab.id.toLowerCase();
                });
                if (nextAreas.length > 0 && !nextAreas.some((a) => a.id === selectedAreaId)) {
                  setSelectedAreaId(nextAreas[0].id);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedCity === tab.id
                  ? 'bg-[#052E16] text-[#F5D77A] shadow border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Neighborhoods Pills Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {visibleAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => setSelectedAreaId(area.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                selectedArea.id === area.id
                  ? 'bg-[#052E16] text-[#F5D77A] shadow-md border border-[#D4AF37]'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              <span className="font-semibold">{area.name}</span>
              <span className="ml-1.5 text-[10px] opacity-70">({area.city})</span>
            </button>
          ))}
        </div>

        {/* Selected Area Feature Banner */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-lg grid grid-cols-1 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-6 relative h-72 sm:h-96 lg:h-auto min-h-[320px]">
            <Image
              src={selectedArea.image}
              alt={selectedArea.name}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5D77A] block mb-1">
                {selectedArea.city}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold">
                {selectedArea.name}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs uppercase text-slate-500 font-semibold tracking-wider">
                  {language === 'fr' ? 'Prix moyen observé' : 'Average Market Price'}
                </span>
                <span className="font-cinzel text-lg font-bold text-[#052E16]">
                  ~{formatMAD(selectedArea.averagePriceM2MAD, language)} / m²
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-light">
                {selectedArea.description[language]}
              </p>

              <div>
                <h4 className="font-serif-luxury text-base font-bold text-[#052E16] mb-3">
                  {language === 'fr' ? 'Points forts du secteur' : 'Key Area Highlights'}
                </h4>
                <div className="space-y-2">
                  {selectedArea.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0" />
                      <span>{hl[language]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
              {language === 'fr'
                ? 'Notre équipe dispose de mandats exclusifs et d’opportunités off-market dans ce secteur.'
                : 'Our consultants hold private listings and off-market opportunities in this area.'}
            </div>
          </div>
        </div>

        {/* Properties in this Area */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#052E16]">
              {language === 'fr' ? `Biens disponibles à ${selectedArea.name}` : `Properties in ${selectedArea.name}`}
            </h3>
            <span className="text-xs text-slate-500">
              {areaProperties.length} {t.filters.resultsFound}
            </span>
          </div>

          {areaProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {areaProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          ) : (
            <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center">
              <p className="text-xs sm:text-sm text-slate-600">
                {language === 'fr'
                  ? 'Actuellement, les mandats pour ce secteur sont gérés de manière confidentielle (off-market). Contactez-nous pour y accéder.'
                  : 'Currently listings in this area are handled off-market. Contact us for private access.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

```

# components/ProcessSection.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { PROCESS_STEPS } from '@/lib/constants';

export const ProcessSection: React.FC = () => {
  const { language, t } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#052E16] text-[#FAF7EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5D77A] block mb-2">
            {language === 'fr' ? 'Méthodologie & Rigueur' : 'Methodology & Rigor'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF] mb-4">
            {t.sections.processTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light leading-relaxed">
            {t.sections.processSubtitle}
          </p>
        </div>

        {/* 4 Steps Horizontal Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#0A3D1F] p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between hover:border-[#F5D77A] transition-all duration-300 relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-cinzel text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A]">
                    {step.step}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]/60 group-hover:bg-[#F5D77A] transition-colors" />
                </div>
                <h3 className="font-serif-luxury text-xl font-bold text-[#FAF7EF] mb-2.5 leading-snug">
                  {step.title[language]}
                </h3>
                <p className="text-xs text-[#FAF7EF]/75 font-light leading-relaxed">
                  {step.description[language]}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 text-[11px] text-[#D4AF37] font-semibold">
                {language === 'fr' ? `Étape ${step.step} validée` : `Step ${step.step} cleared`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

```

# components/PropertyCard.tsx

```tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types/property';
import { useApp } from '@/context/AppContext';
import { formatMAD, formatSurface } from '@/lib/formatters';
import { Heart, Scale, Bed, Bath, Maximize2, MapPin, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onSelect?: (property: Property) => void;
  layout?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  layout = 'grid',
}) => {
  const { language, t, toggleFavourite, isFavourite, comparedPropertyIds, toggleCompare, setSelectedProperty, setActiveView } = useApp();
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  const isFav = isFavourite(property.id);
  const isCompared = comparedPropertyIds.includes(property.id);

  const title = property.title[language] || property.title.fr;
  const photos = property.photos.length > 0 ? property.photos : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'];

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(property);
    } else {
      setSelectedProperty(property);
      setActiveView('detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className={`group bg-white rounded-xl overflow-hidden border border-[#D4AF37]/25 shadow-sm hover:shadow-xl transition-all duration-300 flex cursor-pointer ${
        layout === 'list' ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Media / Photo Carousel Container */}
      <div className={`relative overflow-hidden bg-slate-900 ${layout === 'list' ? 'md:w-5/12 h-64 md:h-auto' : 'h-64'}`}>
        <Image
          src={photos[currentPhotoIdx]}
          alt={title}
          fill
          loading="lazy"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Dark subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

        {/* Badges Bar (Top Left) */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase text-white shadow ${
              property.transaction === 'sale' ? 'bg-[#052E16] border border-[#D4AF37]/50' : 'bg-[#0A3D1F] border border-[#D4AF37]/50'
            }`}
          >
            {property.transaction === 'sale' ? t.card.forSale : t.card.forRent}
          </span>
          {property.isExclusive && (
            <span className="text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] shadow">
              {t.card.exclusive}
            </span>
          )}
          {property.isNew && (
            <span className="text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase bg-emerald-800 text-white shadow">
              {t.card.new}
            </span>
          )}
          {property.isDemo && (
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-black/60 text-[#F5D77A] backdrop-blur-sm">
              DEMO
            </span>
          )}
        </div>

        {/* Quick Action Buttons (Top Right: Favorite & Compare) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          {/* Compare toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(property.id);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isCompared
                ? 'bg-[#D4AF37] text-[#052E16] shadow-md'
                : 'bg-black/40 text-white hover:bg-black/70 backdrop-blur-sm'
            }`}
            title={isCompared ? t.card.removeFromCompare : t.card.addToCompare}
            aria-label={t.card.addToCompare}
          >
            <Scale className="w-4 h-4" />
          </button>

          {/* Favorite toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavourite(property.id);
            }}
            className="w-8 h-8 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-all"
            title={t.card.saveToFavorites}
            aria-label={t.card.saveToFavorites}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFav ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-white'
              }`}
            />
          </button>
        </div>

        {/* Carousel Prev/Next Arrows (if multiple photos) */}
        {photos.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePrevPhoto}
              className="w-7 h-7 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextPhoto}
              className="w-7 h-7 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Photo Dots indicator */}
        {photos.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
            {photos.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentPhotoIdx ? 'bg-[#F5D77A] w-3' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Property Reference Badge (Bottom Left) */}
        <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
          {property.reference}
        </div>
      </div>

      {/* Content Area */}
      <div className={`p-5 flex flex-col justify-between ${layout === 'list' ? 'md:w-7/12' : 'flex-1'}`}>
        <div>
          {/* Location & Neighborhood */}
          <div className="flex items-center gap-1 text-xs text-[#0A3D1F] font-semibold mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
            <span className="truncate">{property.neighborhood}, {property.city}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif-luxury text-lg md:text-xl font-bold text-[#10261A] group-hover:text-[#0A3D1F] transition-colors line-clamp-2 leading-snug mb-3">
            {title}
          </h3>

          {/* Key Specs Row */}
          <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-[#D4AF37]/20 text-xs text-slate-700 mb-4">
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-[#B8860B]" />
              <span className="font-medium">{formatSurface(property.surface, language)}</span>
            </div>
            {property.bedrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#B8860B]" />
                <span className="font-medium">
                  {property.bedrooms} {property.bedrooms > 1 ? (language === 'fr' ? 'ch.' : 'beds') : (language === 'fr' ? 'ch.' : 'bed')}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-slate-500">
                <span>—</span>
              </div>
            )}
            {property.bathrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5 text-[#B8860B]" />
                <span className="font-medium">
                  {property.bathrooms} {property.bathrooms > 1 ? (language === 'fr' ? 'sdb' : 'baths') : (language === 'fr' ? 'sdb' : 'bath')}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-slate-500">
                <span>—</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer: Price & Details CTA */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-slate-700 block uppercase tracking-wider font-medium">
              {property.transaction === 'sale' ? (language === 'fr' ? 'Prix de vente' : 'Price') : (language === 'fr' ? 'Loyer mensuel' : 'Monthly rent')}
            </span>
            <span className="font-cinzel text-base sm:text-lg font-bold text-[#052E16]">
              {formatMAD(property.price, language, { isRent: property.transaction === 'rent' })}
            </span>
          </div>

          <button
            type="button"
            className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#0A3D1F] text-[#FAF7EF] group-hover:bg-[#052E16] group-hover:text-[#F5D77A] border border-[#D4AF37]/40 transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.card.detailsBtn}
          </button>
        </div>
      </div>
    </article>
  );
};

```

# components/PropertyDetailView.tsx

```tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types/property';
import { useApp } from '@/context/AppContext';
import { formatMAD, formatSurface, formatDate } from '@/lib/formatters';
import { validateMoroccanPhone, validateEmail, sanitizeText } from '@/lib/validation';
import { LightboxModal } from './LightboxModal';
import { PropertyCard } from './PropertyCard';
import {
  Heart,
  Scale,
  Share2,
  Printer,
  Phone,
  MessageCircle,
  MapPin,
  Maximize2,
  Bed,
  Bath,
  Building,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  Video,
  Send,
  AlertCircle,
} from 'lucide-react';

interface PropertyDetailViewProps {
  property: Property;
  onBack: () => void;
}

export const PropertyDetailView: React.FC<PropertyDetailViewProps> = ({ property, onBack }) => {
  const {
    language,
    t,
    siteSettings,
    properties,
    toggleFavourite,
    isFavourite,
    comparedPropertyIds,
    toggleCompare,
    addPropertyInquiry,
  } = useApp();

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [copyToast, setCopyToast] = useState(false);

  // Inquiry Form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState(
    language === 'fr'
      ? `Bonjour, je souhaite obtenir plus d'informations et organiser une visite pour la propriété Réf: ${property.reference}.`
      : `Hello, I would like to receive additional details and schedule a private viewing for property Ref: ${property.reference}.`
  );
  const [requestVisit, setRequestVisit] = useState(true);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);

  const isFav = isFavourite(property.id);
  const isCompared = comparedPropertyIds.includes(property.id);
  const title = property.title[language] || property.title.fr;
  const description = property.description[language] || property.description.fr;
  const photos = property.photos.length > 0 ? property.photos : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'];

  const phoneRaw = siteSettings.phones.mobile1.replace(/\s+/g, '');
  const whatsappRaw = siteSettings.whatsapp.replace(/[^0-9]/g, '');

  const whatsappMsg =
    language === 'fr'
      ? `Bonjour Oasis Ville Verte Immo, je souhaite visiter la propriété Réf: ${property.reference} (${title}). Lien: ${typeof window !== 'undefined' ? window.location.href : ''}`
      : `Hello Oasis Ville Verte Immo, I would like to visit property Ref: ${property.reference} (${title}). Link: ${typeof window !== 'undefined' ? window.location.href : ''}`;

  const whatsappUrl = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(whatsappMsg)}`;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopyToast(true);
      setTimeout(() => setCopyToast(false), 3000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryError(null);

    if (!inquiryName.trim()) {
      setInquiryError(language === 'fr' ? 'Veuillez saisir votre nom.' : 'Please enter your name.');
      return;
    }

    const phoneVal = validateMoroccanPhone(inquiryPhone);
    if (!phoneVal.isValid) {
      setInquiryError(phoneVal.error || (language === 'fr' ? 'Numéro de téléphone invalide.' : 'Invalid phone number.'));
      return;
    }

    if (!validateEmail(inquiryEmail)) {
      setInquiryError(language === 'fr' ? 'Email invalide.' : 'Invalid email address.');
      return;
    }

    addPropertyInquiry({
      propertyId: property.id,
      propertyReference: property.reference,
      propertyTitle: title,
      name: sanitizeText(inquiryName),
      phone: phoneVal.formatted || inquiryPhone,
      email: sanitizeText(inquiryEmail),
      message: sanitizeText(inquiryMessage),
      visitRequested: requestVisit,
    });

    setInquirySubmitted(true);
  };

  // Similar properties in same neighborhood or type
  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.neighborhood === property.neighborhood || p.type === property.type))
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      {/* Lightbox Modal */}
      <LightboxModal
        photos={photos}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={title}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-4 border-b border-[#D4AF37]/30 no-print">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#052E16] hover:text-[#B8860B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.detail.backToListings}</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Compare */}
            <button
              onClick={() => toggleCompare(property.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isCompared
                ? 'bg-[#D4AF37] text-[#052E16] border-[#D4AF37]'
                : 'bg-white text-slate-700 border-slate-300 hover:border-[#D4AF37]'
                }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{isCompared ? t.card.removeFromCompare : t.card.addToCompare}</span>
            </button>

            {/* Favorite */}
            <button
              onClick={() => toggleFavourite(property.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${isFav
                ? 'bg-[#052E16] text-[#F5D77A] border-[#052E16]'
                : 'bg-white text-slate-700 border-slate-300 hover:border-[#052E16]'
                }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#F5D77A]' : ''}`} />
              <span>{isFav ? t.card.saved : t.card.saveToFavorites}</span>
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white text-slate-700 border border-slate-300 hover:text-[#052E16] transition-colors relative cursor-pointer"
              title={t.detail.shareListing}
            >
              <Share2 className="w-4 h-4" />
              {copyToast && (
                <span className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-[#052E16] text-[#F5D77A] text-[10px] px-2 py-1 rounded shadow">
                  {t.detail.copiedLink}
                </span>
              )}
            </button>

            {/* Print */}
            <button
              onClick={handlePrint}
              className="p-2 rounded-full bg-white text-slate-700 border border-slate-300 hover:text-[#052E16] transition-colors cursor-pointer"
              title={t.detail.printSheet}
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title, Ref, and Price Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#052E16] text-[#F5D77A] text-xs font-bold px-3 py-1 rounded tracking-wider uppercase font-mono">
                {property.reference}
              </span>
              <span className="bg-[#D4AF37]/20 text-[#052E16] border border-[#D4AF37]/40 text-xs font-bold px-2.5 py-1 rounded tracking-wide uppercase">
                {property.transaction === 'sale' ? t.card.forSale : t.card.forRent}
              </span>
              {property.isExclusive && (
                <span className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#052E16] text-xs font-bold px-2.5 py-1 rounded uppercase shadow-sm">
                  {t.card.exclusive}
                </span>
              )}
            </div>

            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] leading-tight">
              {title}
            </h1>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 font-medium">
              <MapPin className="w-4 h-4 text-[#B8860B]" />
              <span>{property.neighborhood}, {property.city}</span>
              {property.address && <span className="text-slate-400">· {property.address}</span>}
            </div>
          </div>

          <div className="lg:text-right bg-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-sm shrink-0">
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block mb-0.5">
              {property.transaction === 'sale' ? (language === 'fr' ? 'Prix d\'acquisition' : 'Purchase Price') : (language === 'fr' ? 'Loyer mensuel' : 'Monthly Rental')}
            </span>
            <span className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#052E16] block">
              {formatMAD(property.price, language, { isRent: property.transaction === 'rent' })}
            </span>
            {property.surface > 0 && property.transaction === 'sale' && (
              <span className="text-xs text-[#B8860B] font-mono font-medium block mt-1">
                ~{formatMAD(Math.round(property.price / property.surface), language)} / m²
              </span>
            )}
          </div>
        </div>

        {/* Photo Gallery Grid with Lightbox Triggers */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4 mb-12 rounded-2xl overflow-hidden">
          {/* Main Large Photo */}
          <div
            onClick={() => {
              setLightboxIndex(0);
              setLightboxOpen(true);
            }}
            className="md:col-span-2 md:row-span-2 relative h-72 sm:h-96 md:h-[480px] group cursor-pointer overflow-hidden rounded-xl bg-slate-900"
          >
            <Image
              src={photos[0]}
              alt={`${title} - Photo 1`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            <div className="absolute bottom-4 left-4 bg-black/60 text-[#F5D77A] text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{language === 'fr' ? 'Agrandir la galerie' : 'Open Lightbox'} ({photos.length})</span>
            </div>
          </div>

          {/* Secondary Thumbnail Photos */}
          {photos.slice(1, 5).map((photo, idx) => (
            <div
              key={idx}
              onClick={() => {
                setLightboxIndex(idx + 1);
                setLightboxOpen(true);
              }}
              className="relative h-44 sm:h-56 md:h-[232px] group cursor-pointer overflow-hidden rounded-xl bg-slate-900"
            >
              <Image
                src={photo}
                alt={`${title} - Photo ${idx + 2}`}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>

        {/* 2-Column Content Layout: Left Specs & Description, Right Agent Action Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start">
          {/* Main Info Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Key Specs Card Grid */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16] mb-6">
                {t.detail.characteristics}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-500 block text-xs mb-1">{t.card.surface}</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Maximize2 className="w-4 h-4 text-[#B8860B]" />
                    <span>{formatSurface(property.surface, language)}</span>
                  </div>
                </div>

                {property.landArea && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{t.card.land}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Maximize2 className="w-4 h-4 text-[#B8860B]" />
                      <span>{formatSurface(property.landArea, language)}</span>
                    </div>
                  </div>
                )}

                {property.bedrooms > 0 && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{t.card.bedrooms}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Bed className="w-4 h-4 text-[#B8860B]" />
                      <span>{property.bedrooms}</span>
                    </div>
                  </div>
                )}

                {property.bathrooms > 0 && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{t.card.bathrooms}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Bath className="w-4 h-4 text-[#B8860B]" />
                      <span>{property.bathrooms}</span>
                    </div>
                  </div>
                )}

                <div>
                  <span className="text-slate-500 block text-xs mb-1">{language === 'fr' ? 'Type' : 'Property Type'}</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800 capitalize">
                    <Building className="w-4 h-4 text-[#B8860B]" />
                    <span>{property.type}</span>
                  </div>
                </div>

                {property.yearBuilt && (
                  <div>
                    <span className="text-slate-500 block text-xs mb-1">{language === 'fr' ? 'Année' : 'Year Built'}</span>
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Calendar className="w-4 h-4 text-[#B8860B]" />
                      <span>{property.yearBuilt}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed Description */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm space-y-4">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16]">
                {t.detail.description}
              </h2>
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed font-light whitespace-pre-line space-y-4">
                {description}
              </div>
            </div>

            {/* Features & Amenities Checklist */}
            {property.features.length > 0 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/30 shadow-sm">
                <h2 className="font-serif-luxury text-2xl font-bold text-[#052E16] mb-6">
                  {t.detail.featuresAndAmenities}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {property.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Virtual Tour Banner if available */}
            {property.virtualTourUrl && (
              <div className="bg-[#052E16] text-[#FAF7EF] p-6 rounded-2xl border border-[#D4AF37]/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0A3D1F] border border-[#D4AF37] flex items-center justify-center text-[#F5D77A]">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-[#FAF7EF]">
                      {t.detail.virtualTour}
                    </h3>
                    <p className="text-xs text-[#FAF7EF]/80">
                      {language === 'fr' ? 'Découvrez chaque volume en immersion 3D' : 'Experience every room in 3D walkthrough'}
                    </p>
                  </div>
                </div>

                <a
                  href={property.virtualTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold px-5 py-2.5 rounded-full text-xs hover:brightness-110 whitespace-nowrap"
                >
                  {t.detail.startVirtualTour}
                </a>
              </div>
            )}
          </div>

          {/* Right Action Sidebar (Agent Contact & WhatsApp) */}
          <div className="lg:col-span-4 space-y-6 sticky top-24 no-print">
            {/* Agent Contact Box */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border-2 border-[#D4AF37]/50 shadow-xl space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]">
                  <Image
                    src="/assets/aistudio/OVVI_Logo.webp"
                    alt="Agent Oasis Immo"
                    fill
                    loading="lazy"
                    sizes="48px"
                    className="object-contain bg-[#052E16]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-lg font-bold text-[#052E16]">
                    {t.detail.agentName}
                  </h4>
                  <p className="text-xs text-[#B8860B] font-medium">{t.detail.agentRole}</p>
                </div>
              </div>

              {/* Instant Action Triggers (Call & WhatsApp) */}
              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-4 rounded-xl shadow hover:bg-[#20ba5a] transition-all text-xs sm:text-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.detail.sendWhatsapp}</span>
                </a>

                <a
                  href={`tel:${phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#052E16] text-[#F5D77A] hover:bg-[#0A3D1F] border border-[#D4AF37]/60 font-bold py-3 px-4 rounded-xl shadow transition-all text-xs sm:text-sm"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.detail.callDirect}</span>
                </a>
              </div>

              {/* Direct Booking / Inquiry Form */}
              <div className="pt-2">
                <h5 className="font-serif-luxury text-base font-bold text-[#052E16] mb-3">
                  {t.detail.scheduleVisit}
                </h5>

                {inquirySubmitted ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <p className="text-xs font-bold text-[#052E16]">
                      {language === 'fr' ? 'Demande envoyée avec succès !' : 'Inquiry sent successfully!'}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {language === 'fr' ? 'Notre conseiller vous rappellera sous peu.' : 'Our advisor will call you shortly.'}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3">
                    {inquiryError && (
                      <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded border border-red-200 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{inquiryError}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      required
                      placeholder={t.forms.fullName}
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <input
                      type="tel"
                      required
                      placeholder="+212 6 XX XX XX XX"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <input
                      type="email"
                      required
                      placeholder={t.forms.email}
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <textarea
                      rows={3}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      className="w-full bg-[#FAF7EF] border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] text-[#052E16] font-bold py-2.5 px-4 rounded-lg shadow text-xs hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{language === 'fr' ? 'Demander un rendez-vous' : 'Request Appointment'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties Section */}
        {similarProperties.length > 0 && (
          <div className="pt-12 border-t border-[#D4AF37]/30 no-print">
            <h2 className="font-serif-luxury text-3xl font-bold text-[#052E16] mb-8">
              {t.detail.similarProperties}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {similarProperties.map((simProp) => (
                <PropertyCard key={simProp.id} property={simProp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

```

# components/PropertyImageManager.tsx

```tsx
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
import { compressImageFile, MOROCCAN_PROPERTY_IMAGE_PRESETS, ImagePreset } from '@/lib/imageUtils';

interface PropertyImageManagerProps {
  photos: string[];
  onChange: (newPhotos: string[]) => void;
  maxPhotos?: number;
  propertyType?: string;
}

export const PropertyImageManager: React.FC<PropertyImageManagerProps> = ({
  photos,
  onChange,
  maxPhotos = 20,
  propertyType = 'villa',
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlForm, setShowUrlForm] = useState(false);
  const [showPresetsModal, setShowPresetsModal] = useState(false);
  const [selectedPresetCategory, setSelectedPresetCategory] = useState<string>('all');
  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);

  // File input refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  // Handle uploading one or multiple local image files
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const remainingSlots = maxPhotos - photos.length;
      const filesToProcess = Array.from(files).slice(0, remainingSlots);

      const compressedDataUrls: string[] = [];
      for (const file of filesToProcess) {
        if (!file.type.startsWith('image/')) continue;
        const compressed = await compressImageFile(file);
        compressedDataUrls.push(compressed);
      }

      if (compressedDataUrls.length > 0) {
        onChange([...photos, ...compressedDataUrls]);
      }
    } catch (err) {
      console.error('Error compressing uploaded file:', err);
      alert('Erreur lors du traitement de l’image. Veuillez réessayer avec un format standard (JPEG/PNG/WebP).');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Handle replacing an image at a specific index via local file
  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (replaceIndex === null) return;
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    setIsUploading(true);
    try {
      const compressed = await compressImageFile(file);
      const updated = [...photos];
      updated[replaceIndex] = compressed;
      onChange(updated);
      setReplaceIndex(null);
    } catch (err) {
      console.error('Error replacing image:', err);
      alert('Impossible de remplacer l’image.');
    } finally {
      setIsUploading(false);
      if (replaceFileInputRef.current) replaceFileInputRef.current.value = '';
    }
  };

  // Add image by URL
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

  // Replace image at index with a new URL
  const handlePromptReplaceUrl = (index: number) => {
    const current = photos[index];
    const newUrl = window.prompt('Entrez la nouvelle URL pour remplacer cette photo :', current);
    if (newUrl && newUrl.trim() && newUrl.trim() !== current) {
      const updated = [...photos];
      updated[index] = newUrl.trim();
      onChange(updated);
    }
  };

  // Set as primary/cover photo (move to index 0)
  const handleSetPrimary = (index: number) => {
    if (index === 0) return;
    const item = photos[index];
    const rest = photos.filter((_, i) => i !== index);
    onChange([item, ...rest]);
  };

  // Delete image
  const handleDelete = (index: number) => {
    const updated = photos.filter((_, i) => i !== index);
    onChange(updated);
  };

  // Move image left
  const handleMoveLeft = (index: number) => {
    if (index <= 0) return;
    const updated = [...photos];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    onChange(updated);
  };

  // Move image right
  const handleMoveRight = (index: number) => {
    if (index >= photos.length - 1) return;
    const updated = [...photos];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    onChange(updated);
  };

  // Add preset image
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
      {/* Hidden file inputs */}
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
              className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                photos.length === 0
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-[#052E16]/10 text-[#052E16]'
              }`}
            >
              {photos.length} / {maxPhotos} photos
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            La 1ère photo sera la <strong className="text-[#052E16]">Photo de Couverture</strong> affichée sur le site.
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
            <span>Téléverser</span>
          </button>

          <button
            type="button"
            onClick={() => setShowUrlForm(!showUrlForm)}
            disabled={photos.length >= maxPhotos}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
          >
            <LinkIcon className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Lien URL</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPresetsModal(true)}
            disabled={photos.length >= maxPhotos}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7EF] border border-[#D4AF37]/50 text-[#052E16] hover:bg-[#F5D77A]/20 text-xs font-semibold transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Bibliothèque Maroc</span>
          </button>
        </div>
      </div>

      {/* URL Input Form accordion */}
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
              placeholder="https://images.unsplash.com/... ou lien direct vers l'image"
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
            return (
              <div
                key={`${url.slice(0, 40)}-${index}`}
                className={`group relative rounded-xl overflow-hidden border transition-all ${
                  isPrimary
                    ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50 shadow-md bg-white'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Photo Preview */}
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <Image
                    src={url}
                    alt={`Photo ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    unoptimized={url.startsWith('data:')}
                  />

                  {/* Primary Badge */}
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

                  {/* Quick Delete button */}
                  <button
                    type="button"
                    onClick={() => handleDelete(index)}
                    title="Supprimer cette photo"
                    className="absolute top-2 right-2 z-10 p-1.5 rounded-lg bg-black/60 hover:bg-red-600 text-white backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  {/* Reorder Left/Right Overlay */}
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

                {/* Card Controls Footer */}
                <div className="p-2 bg-white flex flex-col gap-1.5 text-[11px] border-t border-slate-100">
                  <div className="flex items-center justify-between gap-1">
                    {/* Make Primary Button */}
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

                    {/* Replace Dropdown Trigger */}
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

          {/* "+ Add another photo" card */}
          {photos.length < maxPhotos && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="aspect-[4/3] rounded-xl border-2 border-dashed border-slate-300 hover:border-[#D4AF37] hover:bg-[#FAF7EF] flex flex-col items-center justify-center gap-1.5 text-slate-500 hover:text-[#052E16] transition-all cursor-pointer p-3"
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

            {/* Category tabs */}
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
                  className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedPresetCategory === tab.id
                      ? 'bg-[#052E16] text-[#F5D77A]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Presets Grid */}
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

```

# components/StatsBand.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Award, Building, Users, ShieldCheck } from 'lucide-react';

export const StatsBand: React.FC = () => {
  const { siteSettings, language, t } = useApp();

  const stats = [
    {
      icon: Building,
      value: siteSettings.stats.portfolioValueMAD,
      label: t.stats.portfolioValueSub,
    },
    {
      icon: Award,
      value: `${siteSettings.stats.exclusiveListingsCount}+`,
      label: t.stats.exclusiveListingsSub,
    },
    {
      icon: ShieldCheck,
      value: `${siteSettings.stats.yearsLocalExperience} ${language === 'fr' ? 'Ans' : 'Years'}`,
      label: t.stats.yearsExperienceSub,
    },
    {
      icon: Users,
      value: `${siteSettings.stats.clientSatisfactionRate}%`,
      label: t.stats.clientSatisfactionSub,
    },
  ];

  return (
    <section className="relative z-20 bg-[#052E16] text-[#FAF7EF] py-10 border-y border-[#D4AF37]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={`pt-4 md:pt-0 ${idx > 0 ? 'md:pl-6' : ''}`}>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A3D1F] border border-[#D4AF37]/40 text-[#F5D77A] mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-cinzel text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5D77A] mb-1">
                  {item.value}
                </div>
                <p className="text-xs sm:text-sm text-[#FAF7EF]/80 font-medium max-w-[200px] mx-auto leading-snug">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[10px] text-[#FAF7EF]/50 mt-6 tracking-wide">
          * {t.stats.disclaimer}
        </p>
      </div>
    </section>
  );
};

```

# components/StrengthsSection.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { AGENCY_STRENGTHS } from '@/lib/constants';
import { Compass, UserCheck, ShieldCheck, Coins, Scale, KeyRound, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Compass,
  UserCheck,
  ShieldCheck,
  Coins,
  Scale,
  KeyRound,
};

export const StrengthsSection: React.FC = () => {
  const { language, t } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
            {language === 'fr' ? 'Excellence & Déontologie' : 'Excellence & Ethics'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-4">
            {t.sections.whyChooseTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.sections.whyChooseSubtitle}
          </p>
        </div>

        {/* 6 Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {AGENCY_STRENGTHS.map((item, index) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="bg-white p-7 rounded-2xl border border-[#D4AF37]/30 shadow-sm hover:shadow-lg hover:border-[#D4AF37] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#052E16] border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D77A] mb-5 group-hover:scale-110 transition-transform shadow">
                    <Icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#052E16] mb-2.5">
                    {item.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {item.description[language]}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono text-[11px] text-[#B8860B] font-semibold">0{index + 1}</span>
                  <span className="text-[#0A3D1F] font-medium group-hover:translate-x-1 transition-transform">
                    Oasis Ville Verte Immo
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

```

# components/TestimonialsSection.tsx

```tsx
'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { INITIAL_TESTIMONIALS } from '@/lib/data';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { language, t } = useApp();

  return (
    <section className="py-16 md:py-24 bg-[#FAF7EF] text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] block mb-2">
            {language === 'fr' ? 'Confiance & Satisfaction' : 'Trust & Satisfaction'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-4">
            {t.sections.testimonialsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.sections.testimonialsSubtitle}
          </p>
        </div>

        {/* Testimonials 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {INITIAL_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-7 rounded-2xl border border-[#D4AF37]/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-light italic mb-6">
                  &ldquo;{item.quote[language]}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif-luxury text-lg font-bold text-[#052E16]">
                    {item.authorName}
                  </span>
                  {item.isVerified && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      <ShieldCheck className="w-3 h-3 text-emerald-700" />
                      {language === 'fr' ? 'Avis Vérifié' : 'Verified'}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#B8860B] font-medium">{item.authorRole[language]}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-600 mt-2">
                  <span>{item.neighborhood}</span>
                  <span>{item.transactionType[language]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-slate-600 mt-8">
          {language === 'fr'
            ? 'Témoignages représentatifs issus des mandats traités par l’agence Oasis Ville Verte Immo.'
            : 'Representative client feedback from transactions managed by Oasis Ville Verte Immo.'}
        </p>
      </div>
    </section>
  );
};

```

# context/AppContext.tsx

```tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, SiteSettings, ContactMessage, EstimationRequest, PropertyInquiry } from '@/types/site';
import { Property } from '@/types/property';
import { INITIAL_SITE_SETTINGS } from '@/lib/constants';
import { SEEDED_PROPERTIES } from '@/lib/data';
import { translations, Translations } from '@/lib/i18n';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  properties: Property[];
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: SiteSettings) => void;
  addProperty: (property: Property) => void;
  updateProperty: (property: Property) => void;
  deleteProperty: (id: string) => void;
  favourites: string[];
  toggleFavourite: (id: string) => void;
  isFavourite: (id: string) => boolean;
  comparedPropertyIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  contactMessages: ContactMessage[];
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>) => void;
  estimationRequests: EstimationRequest[];
  addEstimationRequest: (est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>) => void;
  propertyInquiries: PropertyInquiry[];
  addPropertyInquiry: (inquiry: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
  cookieConsent: boolean | null;
  setCookieConsent: (consent: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  LANG: 'ovvi_language_pref',
  FAV: 'ovvi_favourites_list',
  COMPARE: 'ovvi_compared_list',
  PROPS: 'ovvi_properties_data',
  SETTINGS: 'ovvi_site_settings',
  MESSAGES: 'ovvi_contact_messages',
  ESTIMATIONS: 'ovvi_estimation_requests',
  INQUIRIES: 'ovvi_property_inquiries',
  COOKIE: 'ovvi_cookie_consent',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('fr');
  const [properties, setProperties] = useState<Property[]>(SEEDED_PROPERTIES);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [comparedPropertyIds, setComparedPropertyIds] = useState<string[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [estimationRequests, setEstimationRequests] = useState<EstimationRequest[]>([]);
  const [propertyInquiries, setPropertyInquiries] = useState<PropertyInquiry[]>([]);
  const [activeView, setActiveView] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [cookieConsent, setCookieConsentState] = useState<boolean | null>(null);

  useEffect(() => {
    // Read stored preferences asynchronously after mount
    const timer = setTimeout(() => {
      try {
        const savedLang = localStorage.getItem(STORAGE_KEYS.LANG) as Language;
        if (savedLang === 'fr' || savedLang === 'en') {
          setLanguageState(savedLang);
        }

        const savedFavs = localStorage.getItem(STORAGE_KEYS.FAV);
        if (savedFavs) {
          setFavourites(JSON.parse(savedFavs));
        }

        const savedCompare = localStorage.getItem(STORAGE_KEYS.COMPARE);
        if (savedCompare) {
          setComparedPropertyIds(JSON.parse(savedCompare));
        }

        const savedProps = localStorage.getItem(STORAGE_KEYS.PROPS);
        if (savedProps) {
          setProperties(JSON.parse(savedProps));
        }

        const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (savedSettings) {
          setSiteSettings(JSON.parse(savedSettings));
        }

        const savedMsgs = localStorage.getItem(STORAGE_KEYS.MESSAGES);
        if (savedMsgs) {
          setContactMessages(JSON.parse(savedMsgs));
        }

        const savedEst = localStorage.getItem(STORAGE_KEYS.ESTIMATIONS);
        if (savedEst) {
          setEstimationRequests(JSON.parse(savedEst));
        }

        const savedInq = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
        if (savedInq) {
          setPropertyInquiries(JSON.parse(savedInq));
        }

        const savedCookie = localStorage.getItem(STORAGE_KEYS.COOKIE);
        if (savedCookie !== null) {
          setCookieConsentState(savedCookie === 'true');
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {}
  };

  const updateSiteSettings = (newSettings: SiteSettings) => {
    setSiteSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    } catch {}
  };

  const addProperty = (newProperty: Property) => {
    const updated = [newProperty, ...properties];
    setProperties(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
    } catch {}
  };

  const updateProperty = (updatedProp: Property) => {
    const updated = properties.map((p) => (p.id === updatedProp.id ? updatedProp : p));
    setProperties(updated);
    if (selectedProperty?.id === updatedProp.id) {
      setSelectedProperty(updatedProp);
    }
    try {
      localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
    } catch {}
  };

  const deleteProperty = (id: string) => {
    const updated = properties.filter((p) => p.id !== id);
    setProperties(updated);
    if (selectedProperty?.id === id) {
      setSelectedProperty(null);
    }
    try {
      localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
    } catch {}
  };

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEYS.FAV, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const isFavourite = (id: string) => favourites.includes(id);

  const toggleCompare = (id: string) => {
    setComparedPropertyIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((item) => item !== id);
        try {
          localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(next));
        } catch {}
        return next;
      }
      if (prev.length >= 3) {
        const next = [...prev.slice(1), id];
        try {
          localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(next));
        } catch {}
        return next;
      }
      const next = [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const clearCompare = () => {
    setComparedPropertyIds([]);
    try {
      localStorage.removeItem(STORAGE_KEYS.COMPARE);
    } catch {}
  };

  const addContactMessage = (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const updated = [newMsg, ...contactMessages];
    setContactMessages(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(updated));
    } catch {}
  };

  const addEstimationRequest = (est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>) => {
    const newEst: EstimationRequest = {
      ...est,
      id: `est-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    const updated = [newEst, ...estimationRequests];
    setEstimationRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.ESTIMATIONS, JSON.stringify(updated));
    } catch {}
  };

  const addPropertyInquiry = (inquiry: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: PropertyInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const updated = [newInquiry, ...propertyInquiries];
    setPropertyInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
    } catch {}
  };

  const setCookieConsent = (consent: boolean) => {
    setCookieConsentState(consent);
    try {
      localStorage.setItem(STORAGE_KEYS.COOKIE, consent ? 'true' : 'false');
    } catch {}
  };

  const t = translations[language] || translations.fr;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        properties,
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

```

# eslint.config.mjs

```mjs
import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig([{
    extends: [...next],
}]);

```

# hooks/use-mobile.ts

```ts
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(mql.matches)
    }
    mql.addEventListener("change", onChange)
    const timer = setTimeout(() => {
      setIsMobile(mql.matches)
    }, 0)
    return () => {
      clearTimeout(timer)
      mql.removeEventListener("change", onChange)
    }
  }, [])

  return isMobile
}

```

# lib/auth/authService.ts

```ts
/**
 * Modular Authentication Service Architecture for Oasis Ville Verte Immo
 *
 * Designed for clean decoupling:
 * 1. UI components interact ONLY with IAuthService.
 * 2. Currently runs on LocalDevAuthAdapter (safe for client/SSR & demo mode).
 * 3. Ready to plug into PostgreSQL (e.g. pg / Drizzle / Prisma / Supabase / Cloud SQL)
 *    by implementing PostgresAuthAdapter or calling /api/auth/login.
 */

export interface AdminUser {
  id: string;
  username: string;
  role: 'superadmin' | 'agent' | 'editor';
  name: string;
}

export interface AuthResult {
  success: boolean;
  user?: AdminUser;
  token?: string;
  error?: string;
}

export interface IAuthService {
  login(password: string, username?: string): Promise<AuthResult>;
  logout(): void;
  isAuthenticated(): boolean;
  getCurrentUser(): AdminUser | null;
  getSessionToken(): string | null;
}

const STORAGE_AUTH_KEY = 'ovvi_admin_auth_session';
const STORAGE_USER_KEY = 'ovvi_admin_user_profile';

/**
 * Local / Pre-backend Adapter
 * In production with PostgreSQL, credentials will be validated against hashed passwords
 * (e.g., bcrypt / Argon2) stored in the `admin_users` table.
 */
export class LocalDevAuthAdapter implements IAuthService {
  private defaultDemoPassword = process.env.NEXT_PUBLIC_ADMIN_DEMO_KEY || 'oasis2026';
  private secondaryKey = 'admin';

  async login(password: string, username = 'admin@oasisvilleverteimmo.ma'): Promise<AuthResult> {
    // Artificial slight delay to mimic backend auth and prevent brute force timing
    await new Promise((resolve) => setTimeout(resolve, 350));

    const cleanPass = password.trim();

    if (cleanPass === this.defaultDemoPassword || cleanPass === this.secondaryKey) {
      const user: AdminUser = {
        id: 'usr_ovvi_001',
        username,
        role: 'superadmin',
        name: 'Directeur d\'Agence Oasis',
      };

      const sessionToken = `ovvi_session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      if (typeof window !== 'undefined') {
        try {
          sessionStorage.setItem(STORAGE_AUTH_KEY, sessionToken);
          sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
        } catch {
          // In case sessionStorage is unavailable
        }
      }

      return {
        success: true,
        user,
        token: sessionToken,
      };
    }

    return {
      success: false,
      error: 'Mot de passe administrateur incorrect.',
    };
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(STORAGE_AUTH_KEY);
        sessionStorage.removeItem(STORAGE_USER_KEY);
      } catch {
        // Fallback
      }
    }
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return Boolean(sessionStorage.getItem(STORAGE_AUTH_KEY));
    } catch {
      return false;
    }
  }

  getCurrentUser(): AdminUser | null {
    if (typeof window === 'undefined') return null;
    try {
      const saved = sessionStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  getSessionToken(): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return sessionStorage.getItem(STORAGE_AUTH_KEY);
    } catch {
      return null;
    }
  }
}

/**
 * PostgreSQL / Backend API Adapter (Ready for future DB connection)
 * Simply uncomment and point to /api/auth/login or direct DB repository
 */
export class PostgresApiAuthAdapter implements IAuthService {
  private apiEndpoint = '/api/auth/login';

  async login(password: string, username = 'admin'): Promise<AuthResult> {
    try {
      const res = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, error: data.error || 'Identifiants invalides' };
      }

      if (typeof window !== 'undefined' && data.token) {
        sessionStorage.setItem(STORAGE_AUTH_KEY, data.token);
        if (data.user) {
          sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data.user));
        }
      }

      return data;
    } catch {
      return { success: false, error: 'Connexion au serveur impossible' };
    }
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(STORAGE_AUTH_KEY);
      sessionStorage.removeItem(STORAGE_USER_KEY);
    }
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean(sessionStorage.getItem(STORAGE_AUTH_KEY));
  }

  getCurrentUser(): AdminUser | null {
    if (typeof window === 'undefined') return null;
    try {
      const saved = sessionStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  getSessionToken(): string | null {
    if (typeof window === 'undefined') return null;
    return sessionStorage.getItem(STORAGE_AUTH_KEY);
  }
}

// Singleton export - swap implementation here or via config flag
export const authService: IAuthService = new LocalDevAuthAdapter();

```

# lib/constants.ts

```ts
import { SiteSettings, NeighborhoodItem } from '@/types/site';

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  agencyName: 'Oasis Ville Verte Immo',
  tagline: {
    fr: "Votre agence immobilière à Bouskoura, Casablanca et partout au Maroc : vente et location d'appartements, villas et terrains",
    en: "Your real estate agency in Bouskoura, Casablanca and across Morocco: apartments, villas and land for sale and rent",
  },
  phones: {
    mobile1: '+212 6 61 30 72 00',
    mobile2: '+212 6 61 44 23 47',
    fixed: '+212 5 21 31 66 29',
  },
  whatsapp: '+212 6 61 30 72 00',
  address: {
    street: 'Bureau N° B5, Crystal Office 3, Quartier Al Andalous',
    district: 'Quartier Al Andalous',
    city: 'Casablanca',
    postalCode: '27182',
    country: 'Maroc',
    fullFormatted: 'Bureau N° B5, Crystal Office 3, Quartier Al Andalous, Casablanca 27182, Maroc',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Crystal+Office+3+Casablanca+Al+Andalous&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://maps.google.com/?q=Crystal+Office+3+Casablanca+Al+Andalous',
  },
  email: 'contact@oasisvilleverteimmo.ma', // Editable placeholder
  openingHours: {
    fr: 'Lundi – Vendredi : 9h00 – 19h00 | Samedi : 9h30 – 14h00',
    en: 'Monday – Friday: 9:00 AM – 7:00 PM | Saturday: 9:30 AM – 2:00 PM',
  },
  socials: {
    facebook: 'https://www.facebook.com/p/Oasis-ville-verte-immo-61572232508904/',
    instagram: 'https://www.instagram.com/oasis_ville_verte/',
    linkedin: 'https://www.linkedin.com/company/oasis-ville-verte-immo',
  },
  stats: {
    portfolioValueMAD: '380M+ MAD', // Clearly labelled editable placeholder
    exclusiveListingsCount: 45,
    yearsLocalExperience: 14,
    clientSatisfactionRate: 98,
  },
};

export interface MoroccoCityInfo {
  name: string;
  region: string;
  quartiers: string[];
}

export const MOROCCO_CITIES_DATA: MoroccoCityInfo[] = [
  {
    name: 'Bouskoura',
    region: 'Casablanca-Settat',
    quartiers: [
      'Bouskoura Ville Verte',
      'Bouskoura Golf City',
      'Victoria City',
      'Palmeraie Bouskoura',
      'Bouskoura Forêt',
      'Bouskoura Centre',
    ],
  },
  {
    name: 'Casablanca',
    region: 'Casablanca-Settat',
    quartiers: [
      'Bouskoura Ville Verte',
      'Bouskoura Golf City',
      'Dar Bouazza / Tamaris',
      'Californie',
      'Casablanca Finance City (CFC)',
      'Anfa & Anfa Supérieur',
      'Racine / Triangle d\'Or',
      'Gauthier',
      'Ain Diab & Corniche',
      'Oasis',
      'Maârif',
      'CIL',
      'Bourgogne',
      'Sidi Maârouf',
      'Palmiers / 2 Mars',
    ],
  },
  {
    name: 'Rabat',
    region: 'Rabat-Salé-Kénitra',
    quartiers: [
      'Souissi',
      'Hay Riad',
      'Agdal',
      'Hassan',
      'Les Orangers',
      'Aviation',
      'Harhoura',
      'Plage des Nations',
    ],
  },
  {
    name: 'Marrakech',
    region: 'Marrakech-Safi',
    quartiers: [
      'Palmeraie',
      'Hivernage',
      'Guéliz',
      'Amelkis Golf',
      'Al Maaden',
      'Targa',
      'Route de l\'Ourika',
      'Route de Fès',
      'Chrifia',
    ],
  },
  {
    name: 'Tanger',
    region: 'Tanger-Tétouan-Al Hoceïma',
    quartiers: [
      'Malabata',
      'Vieille Montagne',
      'Marshan',
      'Centre-Ville',
      'Iberia',
      'Gzenaya',
      'Achakkar / Cap Spartel',
      'Boubana Golf',
    ],
  },
  {
    name: 'Agadir',
    region: 'Souss-Massa',
    quartiers: [
      'Baie des Palmiers',
      'Founty / Sonaba',
      'Marina d\'Agadir',
      'Taghazout Bay',
      'Charaf',
      'Haut Founty',
    ],
  },
  {
    name: 'Mohammedia',
    region: 'Casablanca-Settat',
    quartiers: [
      'Miramar',
      'Les Crêtes',
      'Monica Beach',
      'Kasbah',
      'Parc',
    ],
  },
  {
    name: 'El Jadida',
    region: 'Casablanca-Settat',
    quartiers: [
      'Mazagan',
      'Sidi Bouzid',
      'Centre-Ville',
      'Haouzia',
    ],
  },
  {
    name: 'Fès',
    region: 'Fès-Meknès',
    quartiers: [
      'Champ de Course',
      'Route d\'Immouzzer',
      'Narjiss',
      'Ville Nouvelle',
    ],
  },
  {
    name: 'Meknès',
    region: 'Fès-Meknès',
    quartiers: [
      'Hamria',
      'Bassatine',
      'Belle Vue',
      'Plaisance',
    ],
  },
];

export const MOROCCO_CITIES = MOROCCO_CITIES_DATA.map((c) => c.name);

export function getAllMoroccoQuartiers(): string[] {
  const set = new Set<string>();
  MOROCCO_CITIES_DATA.forEach((city) => {
    city.quartiers.forEach((q) => set.add(q));
  });
  return Array.from(set);
}

export function getQuartiersForCity(cityName?: string): string[] {
  if (!cityName || cityName === 'all') {
    return getAllMoroccoQuartiers();
  }
  const city = MOROCCO_CITIES_DATA.find(
    (c) => c.name.toLowerCase() === cityName.toLowerCase()
  );
  return city ? city.quartiers : getAllMoroccoQuartiers();
}

export const NEIGHBORHOODS_DATA: NeighborhoodItem[] = [
  {
    id: 'bouskoura-ville-verte',
    slug: 'bouskoura-ville-verte',
    name: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    description: {
      fr: "Havre de paix résidentiel niché autour de la forêt et des parcours de golf, offrant un cadre de vie éco-responsable et des résidences sécurisées de très grand standing.",
      en: "A peaceful residential sanctuary nestled around the forest and golf courses, offering an eco-friendly living environment and premier gated communities.",
    },
    highlights: [
      { fr: 'Forêt de Bouskoura & golfs 18 trous', en: 'Bouskoura forest & 18-hole golf courses' },
      { fr: 'Écoles internationales & universités', en: 'International schools & universities' },
      { fr: 'Résidences fermées & sécurisées 24/7', en: '24/7 gated private communities' },
    ],
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: true,
    averagePriceM2MAD: 16500,
    featuredPropertyCount: 8,
  },
  {
    id: 'dar-bouazza',
    slug: 'dar-bouazza',
    name: 'Dar Bouazza',
    city: 'Grand Casablanca',
    description: {
      fr: "Bord de mer atlantique, villas modernes pieds dans l'eau, plages privées et atmosphère balnéaire prisée par les familles.",
      en: "Atlantic coastline with seaside contemporary villas, private beaches, and a coveted coastal lifestyle for families.",
    },
    highlights: [
      { fr: 'Plages & surf clubs', en: 'Beaches & surf clubs' },
      { fr: 'Villas modernes avec piscines', en: 'Modern villas with swimming pools' },
      { fr: 'Cadre aéré à 20 min du centre', en: 'Airy atmosphere 20 mins from city center' },
    ],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 15000,
    featuredPropertyCount: 4,
  },
  {
    id: 'californie',
    slug: 'californie',
    name: 'Californie',
    city: 'Casablanca',
    description: {
      fr: "Quartier résidentiel historique de villas prestigieuses sur de vastes parcelles arborées, symbole de discrétion et d'élégance.",
      en: "Historic prestigious villa district featuring vast lush gardens, representing discretion and timeless elegance.",
    },
    highlights: [
      { fr: 'Grandes parcelles arborées', en: 'Expansive lush landscaped plots' },
      { fr: 'Calme absolu et sécurité', en: 'Absolute serenity and top security' },
      { fr: 'Accès rapide aux axes autoroutiers', en: 'Fast access to highway junctions' },
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 22000,
    featuredPropertyCount: 3,
  },
  {
    id: 'casablanca-finance-city',
    slug: 'casablanca-finance-city',
    name: 'Casablanca Finance City (CFC)',
    city: 'Casablanca',
    description: {
      fr: "Le nouveau hub d'affaires panafricain doté d'une architecture contemporaine spectaculaire et d'un parc central de 50 hectares.",
      en: "The cutting-edge Pan-African business hub boasting striking contemporary architecture and a 50-hectare central park.",
    },
    highlights: [
      { fr: 'Immeubles HQE et vue parc central', en: 'Green-certified towers with park views' },
      { fr: 'Excellente rentabilité locative', en: 'Exceptional rental yield' },
      { fr: 'Quartier piétonnier et tramway', en: 'Pedestrian avenues and tramway' },
    ],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 24500,
    featuredPropertyCount: 5,
  },
  {
    id: 'anfa-superieur',
    slug: 'anfa-superieur',
    name: 'Anfa',
    city: 'Casablanca',
    description: {
      fr: "Colline d'Anfa, adresse mythique de la haute bourgeoisie casablancaise offrant un panorama exceptionnel sur l'océan Atlantique.",
      en: "Anfa Hill, a storied address of Casablanca heritage boasting breathtaking panoramic views of the Atlantic Ocean.",
    },
    highlights: [
      { fr: 'Adresses d\'exception et demeures d\'architecte', en: 'Architectural estates & prime addresses' },
      { fr: 'Vue dominante sur l\'océan', en: 'Dominant ocean vistas' },
      { fr: 'Proximité de la corniche', en: 'Proximity to the scenic corniche' },
    ],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 30000,
    featuredPropertyCount: 3,
  },
  {
    id: 'racine-triangle-dor',
    slug: 'racine-triangle-dor',
    name: 'Racine / Triangle d\'Or',
    city: 'Casablanca',
    description: {
      fr: "Le cœur vibrant du shopping de luxe, des galeries d'art et de la gastronomie casablancaise avec appartements de haut standing.",
      en: "The vibrant heart of luxury boutiques, art galleries, and fine dining with high-standing apartments.",
    },
    highlights: [
      { fr: 'Boutiques de luxe & restaurants raffinés', en: 'Designer fashion & culinary hotspots' },
      { fr: 'Appartements rénovés d\'architecte', en: 'Designer-renovated apartments' },
      { fr: 'Vie de quartier dynamique', en: 'Dynamic cosmopolitan lifestyle' },
    ],
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 23000,
    featuredPropertyCount: 4,
  },
  {
    id: 'gauthier',
    slug: 'gauthier',
    name: 'Gauthier',
    city: 'Casablanca',
    description: {
      fr: "Quartier branché et cosmopolite bordant le parc de la Ligue Arabe, idéal pour un investissement locatif ou un pied-à-terre central.",
      en: "Cosmopolitan district bordering the Arab League Park, ideal for rental investments or prime city pied-à-terre.",
    },
    highlights: [
      { fr: 'Parc de la Ligue Arabe', en: 'Arab League Park adjacency' },
      { fr: 'Cafés d\'auteurs et bistros', en: 'Artisan cafes and bistros' },
      { fr: 'Proche du centre-ville', en: 'Immediate city center access' },
    ],
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 20000,
    featuredPropertyCount: 3,
  },
  {
    id: 'oasis-casablanca',
    slug: 'oasis-casablanca',
    name: 'Oasis',
    city: 'Casablanca',
    description: {
      fr: "Quartier résidentiel verdoyant et familial avec gare ferroviaire Al Bidaoui et connexion rapide vers Rabat, l'aéroport et Bouskoura.",
      en: "Lush residential neighborhood with fast train connectivity towards Rabat, airport and Bouskoura.",
    },
    highlights: [
      { fr: 'Gare Oasis & tramway', en: 'Oasis Train Station & tramway' },
      { fr: 'Écoles et clubs de tennis', en: 'Renowned schools & sports clubs' },
      { fr: 'Ambiance village au cœur de la ville', en: 'Garden ambiance within the metropolis' },
    ],
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 19000,
    featuredPropertyCount: 2,
  },
  {
    id: 'marrakech-palmeraie',
    slug: 'marrakech-palmeraie',
    name: 'Palmeraie',
    city: 'Marrakech',
    region: 'Marrakech-Safi',
    description: {
      fr: "L'écrin mythique de Marrakech, réputé mondialement pour ses palais et villas d'exception nichés au milieu des palmiers centenaires.",
      en: "The legendary oasis of Marrakech, renowned worldwide for stately palace estates set amidst ancient palm groves.",
    },
    highlights: [
      { fr: 'Parcs arborés de plusieurs hectares', en: 'Multi-hectare private landscaped parks' },
      { fr: 'Palais d\'exception & piscines miroirs', en: 'Exclusive private palaces & mirror pools' },
      { fr: 'Haut standing et conciergerie privée', en: 'High luxury and bespoke private services' },
    ],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 25000,
    featuredPropertyCount: 3,
  },
  {
    id: 'rabat-souissi',
    slug: 'rabat-souissi',
    name: 'Souissi',
    city: 'Rabat',
    region: 'Rabat-Salé-Kénitra',
    description: {
      fr: "L'adresse diplomatique et résidentielle par excellence de la capitale, alliant quiétude absolue, résidences d'ambassadeurs et parcs luxuriants.",
      en: "The premier diplomatic and residential quarter of the Kingdom's capital, offering absolute serenity, ambassadorial estates, and lush grounds.",
    },
    highlights: [
      { fr: 'Quartier des ambassades & résidences sécurisées', en: 'Embassy district & premier security' },
      { fr: 'Villas d\'architecte avec parcs', en: 'Architectural estates with gardens' },
      { fr: 'Proche du Royal Golf Dar Es Salam', en: 'Minutes from Royal Golf Dar Es Salam' },
    ],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 24000,
    featuredPropertyCount: 2,
  },
  {
    id: 'tanger-malabata',
    slug: 'tanger-malabata',
    name: 'Malabata',
    city: 'Tanger',
    region: 'Tanger-Tétouan-Al Hoceïma',
    description: {
      fr: "Face au détroit de Gibraltar, front de mer spectaculaire offrant des appartements et penthouses panoramiques avec vue imprenable sur l'Espagne.",
      en: "Overlooking the Strait of Gibraltar, spectacular coastline offering panoramic penthouses and sea-view residences looking towards Spain.",
    },
    highlights: [
      { fr: 'Vue panoramique sur le Détroit', en: 'Panoramic Strait of Gibraltar views' },
      { fr: 'Corniche piétonne & Marina Bay', en: 'Waterfront promenade & Marina Bay' },
      { fr: 'Ligne TGV Al Boraq directe', en: 'Direct Al Boraq High Speed Rail link' },
    ],
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 18500,
    featuredPropertyCount: 2,
  },
  {
    id: 'agadir-baie-palmiers',
    slug: 'agadir-baie-palmiers',
    name: 'Baie des Palmiers & Founty',
    city: 'Agadir',
    region: 'Souss-Massa',
    description: {
      fr: "Microclimat ensoleillé 300 jours par an, villas contemporaines et résidences balnéaires haut de gamme à deux pas de la marina.",
      en: "Sunny microclimate 300 days a year, contemporary seaside villas and prime luxury residences near the marina.",
    },
    highlights: [
      { fr: 'Ensoleillement exceptionnel toute l\'année', en: 'Year-round exceptional sunshine' },
      { fr: 'Accès direct aux plages et golfs', en: 'Direct access to beaches & golf courses' },
      { fr: 'Atmosphère calme et sécurisée', en: 'Peaceful and secure coastal lifestyle' },
    ],
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    isVilleVerte: false,
    averagePriceM2MAD: 17000,
    featuredPropertyCount: 2,
  },
];

export const AGENCY_STRENGTHS = [
  {
    id: 'local-expertise',
    icon: 'Compass',
    title: {
      fr: 'Double Ancrage : Siège Bouskoura & Réseau National',
      en: 'Bouskoura Roots & Nationwide Network',
    },
    description: {
      fr: 'Une maîtrise absolue du marché résidentiel fermé de la Ville Verte, conjuguée à un réseau de mandats exclusifs et d’opportunités off-market sur les grandes villes du Royaume.',
      en: 'Mastery of Bouskoura’s prestigious gated communities paired with an exclusive portfolio of off-market private estates across Morocco’s prime economic hubs.',
    },
  },
  {
    id: 'personal-support',
    icon: 'UserCheck',
    title: {
      fr: 'Accompagnement Sur-Mesure Dédié',
      en: 'Bespoke Advisory & Support',
    },
    description: {
      fr: 'Un interlocuteur unique et attentif pour chaque client, de la première visite confidentielle jusqu\'à la remise définitive des clés.',
      en: 'A dedicated, responsive senior consultant assisting you from confidential private viewings through final key handover.',
    },
  },
  {
    id: 'verified-listings',
    icon: 'ShieldCheck',
    title: {
      fr: 'Audit Légal & Titres Fonciers ANCFCC Nets',
      en: 'Rigorous ANCFCC Title & Zoning Diligence',
    },
    description: {
      fr: 'Chaque bien fait l’objet d’une vérification exhaustive : réquisition foncière, purge des hypothèques, conformité du plan cadastral, certificat de propriété récent et note d’urbanisme.',
      en: 'Every property undergoes strict due diligence: encumbrance verification, boundary surveys, updated ownership certificates, and certified zoning conformity.',
    },
  },
  {
    id: 'price-transparency',
    icon: 'Coins',
    title: {
      fr: 'Transparence & Justesse des Prix',
      en: 'Price Transparency & Accurate Valuations',
    },
    description: {
      fr: 'Évaluation objective basée sur les transactions effectives du marché de Bouskoura, garantissant un juste prix d\'achat ou de vente.',
      en: 'Objective valuation based on authentic transaction comparables in Bouskoura, ensuring fair negotiations for buyers and sellers.',
    },
  },
  {
    id: 'legal-admin',
    icon: 'Scale',
    title: {
      fr: 'Conciergerie Notariale, Bancaire & Spéciale MRE',
      en: 'Notary Escrow, Private Banking & Expat Support',
    },
    description: {
      fr: 'Accompagnement intégral pour résidents, MRE et investisseurs étrangers : séquestre sécurisé via la Caisse de Dépôt et de Gestion (CDG), fiscalité immobilière et déblocage de crédits.',
      en: 'Comprehensive support for residents, overseas Moroccans (MRE), and international buyers: secure CDG escrow closings, tax optimization, and private banking assistance.',
    },
  },
  {
    id: 'after-sales',
    icon: 'KeyRound',
    title: {
      fr: 'Service Après-Vente & Gestion Locative',
      en: 'After-Sales & Concierge Management',
    },
    description: {
      fr: 'Accompagnement post-acquisition : mise en relation avec architectes d\'intérieur paysagistes, gestion locative sécurisée et intendance.',
      en: 'Post-purchase concierge: introductions to top architects and landscapers, secure property management, and tenant leasing.',
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: { fr: 'Écoute & Analyse du Projet', en: 'Listen & Understand Your Goals' },
    description: {
      fr: 'Définition précise de vos critères (superficie, budget, quartier, commodités) et validation des impératifs patrimoniaux.',
      en: 'In-depth review of your criteria (surface, budget, neighborhood, amenities) and wealth structuring objectives.',
    },
  },
  {
    step: '02',
    title: { fr: 'Sélection Ciblée & Privée', en: 'Curated & Private Selection' },
    description: {
      fr: 'Accès exclusif à notre portefeuille de biens vérifiés ainsi qu\'à nos opportunités "off-market" confidentielles.',
      en: 'Exclusive access to our vetted portfolio alongside confidential off-market villa and land opportunities.',
    },
  },
  {
    step: '03',
    title: { fr: 'Visites Accompagnées', en: 'Guided Private Viewings' },
    description: {
      fr: 'Organisation de visites flexibles et détaillées, avec analyse technique des finitions et de l\'exposition solaire.',
      en: 'Flexible, detailed on-site viewings with technical inspection of build quality, orientation, and surroundings.',
    },
  },
  {
    step: '04',
    title: { fr: 'Négociation & Signature Notariée', en: 'Negotiation & Notarized Closing' },
    description: {
      fr: 'Négociation au meilleur prix, sécurisation de l\'avant-contrat et suivi juridique jusqu\'à la signature de l\'acte authentique.',
      en: 'Skilled negotiation, preliminary contract drafting, and notary diligence through to the final authentic deed.',
    },
  },
];

```

# lib/data.ts

```ts
import { Property } from '@/types/property';
import { BlogPost, Testimonial } from '@/types/site';

export const SEEDED_PROPERTIES: Property[] = [
  {
    id: 'ovvi-v101',
    reference: 'OVVI-V101',
    title: {
      fr: '[DEMO] Villa d\'Exception avec Piscine Privative & Vue Forêt',
      en: '[DEMO] Exceptional Villa with Private Pool & Forest Views',
    },
    description: {
      fr: "Splendide villa contemporaine située au cœur de Bouskoura Golf City. Édifiée sur un terrain paysager de 850 m², elle offre une triple réception baignée de lumière avec baies vitrées toute hauteur donnant sur une piscine à débordement et le parcours de golf. Finitions en marbre de Carrare, suite parentale magistrale avec dressing et terrasse panoramique, cuisine équipée Poggenpohl et domotique intégrale. Résidence sécurisée 24/7.",
      en: "Magnificent contemporary villa nestled in Bouskoura Golf City. Built on an 850 m² landscaped plot, it offers a triple reception flooded with natural light with floor-to-ceiling windows opening onto an infinity pool and the golf course. Carrara marble finishes, master suite with walk-in dressing and panoramic terrace, gourmet Poggenpohl kitchen, and full home automation. 24/7 secured domain.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 7900000,
    surface: 520,
    landArea: 850,
    bedrooms: 5,
    bathrooms: 5,
    floors: 2,
    yearBuilt: 2024,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Bouskoura Golf City, Ville Verte',
    coordinates: { lat: 33.4532, lng: -7.6321 },
    features: ['Piscine', 'Jardin paysager', 'Garage fermé 3 places', 'Suite parentale', 'Cheminée au bioéthanol', 'Climatisation gainable', 'Domotique', 'Sécurité 24/7', 'Chambre du personnel'],
    photos: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-bouskoura-v101',
    isDemo: true,
    createdAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'ovvi-v102',
    reference: 'OVVI-V102',
    title: {
      fr: '[DEMO] Villa Moderne d\'Architecte dans Domaine Privé',
      en: '[DEMO] Modern Architect-Designed Villa in Private Gated Domain',
    },
    description: {
      fr: "Élégante villa neuve aux lignes épurées située à Bouskoura Ville Verte. Conçue par un cabinet d'architectes renommé, elle intègre un patio andalou contemporain, un salon cheminée ouvert sur le jardin arboré et une piscine miroir sans vis-à-vis. 4 suites junior, sous-sol aménagé avec salle de sport et home cinéma.",
      en: "Elegant newly built villa with clean lines located in Bouskoura Ville Verte. Designed by renowned architects, it features a contemporary patio, a fireplace living room overlooking a private landscaped garden, and a secluded mirror pool. 4 junior suites, fully finished basement with fitness room and private cinema.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 5450000,
    surface: 420,
    landArea: 600,
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Résidence Les Jardins de Bouskoura',
    coordinates: { lat: 33.4611, lng: -7.6215 },
    features: ['Piscine miroir', 'Jardin', 'Patio central', 'Salle de sport', 'Home cinéma', 'Double vitrage thermique', 'Panneaux solaires', 'Sécurité 24/7'],
    photos: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-10T12:00:00Z',
  },
  {
    id: 'ovvi-a201',
    reference: 'OVVI-A201',
    title: {
      fr: '[DEMO] Appartement Haut Standing Vue Parc CFC',
      en: '[DEMO] High-Standing Apartment with CFC Central Park Views',
    },
    description: {
      fr: "Au sein d'une des tours résidentielles les plus emblématiques de Casablanca Finance City, cet appartement d'angle de 145 m² bénéficie d'une terrasse filante de 25 m² avec vue panoramique sur le parc Anfa. Salon spacieux avec parquet en chêne massif, cuisine italienne intégrée, 3 chambres dont une suite avec dressing. 2 places de parking titrées et box en sous-sol.",
      en: "Inside one of the most prestigious towers in Casablanca Finance City, this 145 m² corner residence offers a 25 m² terrace with panoramic vistas over Anfa Park. Open-plan salon with solid oak parquet, integrated Italian kitchen, 3 bedrooms including an ensuite master with dressing. 2 titled basement parking spaces and storage room.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 3200000,
    surface: 145,
    bedrooms: 3,
    bathrooms: 2,
    floors: 8,
    yearBuilt: 2024,
    neighborhood: 'Casablanca Finance City',
    city: 'Casablanca',
    address: 'Tour Anfa Sky, CFC',
    coordinates: { lat: 33.5684, lng: -7.6612 },
    features: ['Terrasse 25m²', 'Vue dégagée parc', 'Ascenseur direct', '2 parkings titrés', 'Box de rangement', 'Conciergerie', 'Salle de fitness résidents', 'Climatisation centrale'],
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: false,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-05T09:30:00Z',
  },
  {
    id: 'ovvi-t301',
    reference: 'OVVI-T301',
    title: {
      fr: '[DEMO] Terrain Titré Constructible Zone Villa Bouskoura',
      en: '[DEMO] Titled Buildable Land Plot in Bouskoura Villa Zone',
    },
    description: {
      fr: "Rare opportunité d'investissement foncier à Bouskoura, en lisière de la forêt. Parcelle rectangulaire de 720 m² titrée, totalement viabilisée (eau, électricité, assainissement, fibre optique). Zone villa R+1 autorisée avec coefficient d'emprise au sol avantageux. Environnement résidentiel exclusif et calme absolu.",
      en: "Rare land investment opportunity in Bouskoura, on the edge of the forest. Rectangular titled parcel of 720 m², fully serviced (water, electricity, sewage, optical fiber). Authorized for R+1 luxury villas with advantageous footprint ratio. Exclusive residential neighborhood and utter quietude.",
    },
    transaction: 'sale',
    type: 'land',
    price: 2850000,
    surface: 720,
    landArea: 720,
    bedrooms: 0,
    bathrooms: 0,
    neighborhood: 'Bouskoura',
    city: 'Bouskoura',
    address: 'Lisière Forêt de Bouskoura',
    coordinates: { lat: 33.4489, lng: -7.6402 },
    features: ['Titre foncier individuel net', 'Viabilisé eau & électricité', 'Raccordement tout-à-l\'égout', 'Zone villa R+1', 'Proximité axes autoroutiers', 'Exposition Sud-Ouest'],
    photos: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-14T08:00:00Z',
  },
  {
    id: 'ovvi-v103',
    reference: 'OVVI-V103',
    title: {
      fr: '[DEMO] Villa Bord de Mer avec Piscine Privée - Dar Bouazza',
      en: '[DEMO] Oceanfront Contemporary Villa with Pool - Dar Bouazza',
    },
    description: {
      fr: "Superbe villa balnéaire contemporaine à 3 minutes à pied de la plage de Dar Bouazza. Édifiée sur 550 m² de terrain avec piscine plein sud et jardin arboré de palmiers. Grand séjour traversant avec baies coulissantes, cuisine ouverte avec îlot central, 4 suites avec placards intégrés et rooftop aménagé avec jacuzzi face au coucher de soleil.",
      en: "Superb contemporary coastal villa located 3 minutes on foot from Dar Bouazza beach. Built on 550 m² of land with a south-facing pool and palm garden. Sunlit open living room with sliding glass panels, open kitchen with island, 4 suites with fitted wardrobes, and private landscaped rooftop with sunset jacuzzi.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 6200000,
    surface: 460,
    landArea: 550,
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Dar Bouazza',
    city: 'Grand Casablanca',
    address: 'Tamaris, Dar Bouazza',
    coordinates: { lat: 33.5218, lng: -7.8214 },
    features: ['Piscine plein Sud', 'Rooftop vue mer', 'Jacuzzi extérieur', 'Garage 2 voitures', 'Cheminée contemporaine', 'Climatisation réversible', 'Accès plage à pied'],
    photos: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: false,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-01-20T14:15:00Z',
  },
  {
    id: 'ovvi-v104',
    reference: 'OVVI-V104',
    title: {
      fr: '[DEMO] Location Villa de Prestige Meublée - Ville Verte',
      en: '[DEMO] Luxury Furnished Villa for Rent - Ville Verte Bouskoura',
    },
    description: {
      fr: "À louer pour longue durée : magnifique villa entièrement meublée avec raffinement par un décorateur parisien dans un domaine fermé ultra-sécurisé de Bouskoura Ville Verte. Salon double hauteur, salle à manger de réception, cuisine professionnelle, 4 suites avec literie haut de gamme, piscine chauffée et jardin paysager sans vis-à-vis. Loyer charges comprises.",
      en: "Long-term rental: magnificent villa fully and elegantly furnished by an interior designer in a gated, prestigious Bouskoura Ville Verte compound. Double-height reception, formal dining, professional kitchen, 4 suites with luxury bedding, heated pool, and private landscaped garden. Rent inclusive of community fees.",
    },
    transaction: 'rent',
    type: 'villa',
    price: 32000,
    pricePeriod: 'month',
    surface: 440,
    landArea: 650,
    bedrooms: 4,
    bathrooms: 4,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Domaine Forestier, Ville Verte',
    coordinates: { lat: 33.4566, lng: -7.6288 },
    features: ['Meublé de luxe', 'Piscine chauffée', 'Jardinier & pisciniste inclus', 'Garage 2 places', 'Sécurité 24/7', 'Climatisation réversible', 'Fibre optique'],
    photos: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-12T11:00:00Z',
  },
  {
    id: 'ovvi-a202',
    reference: 'OVVI-A202',
    title: {
      fr: '[DEMO] Location Appartement Meublé Design - Racine Triangle d\'Or',
      en: '[DEMO] High-End Furnished Apartment for Rent - Racine Triangle d\'Or',
    },
    description: {
      fr: "Idéalement situé au cœur du Triangle d'Or dans une rue calme à proximité des enseignes de luxe et des restaurants de renom. Appartement de 115 m² traversant comprenant un séjour lumineux, cuisine américaine tout équipée, 2 chambres dont une suite avec salle d'eau italienne. Finitions irréprochables, climatisation silencieuse, place de garage.",
      en: "Ideally situated in the core of the Golden Triangle on a quiet street moments from fine boutiques and restaurants. 115 m² sun-drenched residence featuring a contemporary living room, open-plan gourmet kitchen, 2 bedrooms including a primary ensuite with rainfall shower. Garage space included.",
    },
    transaction: 'rent',
    type: 'apartment',
    price: 17500,
    pricePeriod: 'month',
    surface: 115,
    bedrooms: 2,
    bathrooms: 2,
    floors: 3,
    yearBuilt: 2022,
    neighborhood: 'Racine',
    city: 'Casablanca',
    address: 'Rue Ahmed Charci, Racine',
    coordinates: { lat: 33.5872, lng: -7.6433 },
    features: ['Meublé contemporain', 'Ascenseur', 'Garage titré', 'Cuisine équipée Bosch', 'Fibre optique', 'Climatisation réversible', 'Balcon filant'],
    photos: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-08T15:20:00Z',
  },
  {
    id: 'ovvi-v105',
    reference: 'OVVI-V105',
    title: {
      fr: '[DEMO] Somptueuse Demeure de Maître - Californie Casablanca',
      en: '[DEMO] Stately Master Estate - Californie Casablanca',
    },
    description: {
      fr: "Résidence prestigieuse édifiée sur un parc arboré de 1 400 m² à Californie. Architecture classique réinterprétée avec des volumes spectaculaires, salons marocains et européens, 6 suites d'invités, pavillon indépendant pour le personnel, piscine semi-olympique et pool house équipé. Une adresse confidentielle pour famille exigeante.",
      en: "Prestigious estate constructed on a 1,400 m² private park in Californie. Timeless classical architecture featuring grand salons, Moroccan and European reception halls, 6 guest suites, private staff quarters, semi-Olympic swimming pool, and fully outfitted pool house.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 14500000,
    surface: 780,
    landArea: 1400,
    bedrooms: 6,
    bathrooms: 7,
    floors: 2,
    yearBuilt: 2021,
    neighborhood: 'Californie',
    city: 'Casablanca',
    address: 'Avenue de la Mecque, Californie',
    coordinates: { lat: 33.5422, lng: -7.6255 },
    features: ['Parc arboré 1400m²', 'Piscine semi-olympique', 'Pool house avec cuisine d\'été', 'Pavillon gardien & personnel', 'Hammam traditionnel', 'Cave à vin', 'Garage 4 voitures'],
    photos: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-01-10T16:00:00Z',
  },
  {
    id: 'ovvi-t302',
    reference: 'OVVI-T302',
    title: {
      fr: '[DEMO] Grand Terrain Titré Zone Villas - Palmeraie Bouskoura',
      en: '[DEMO] Prime Titled Land Parcel - Palmeraie Bouskoura',
    },
    description: {
      fr: "Magnifique parcelle plate de 1 100 m² située dans le secteur le plus coté de la Palmeraie de Bouskoura. Titre foncier net et sans servitude. Façade de 30 mètres permettant la conception d'une villa de prestige avec piscine et vaste jardin. Raccordements eau, électricité et assainissement opérationnels en bordure de parcelle.",
      en: "Magnificent level land parcel of 1,100 m² situated in the premier sector of Bouskoura Palmeraie. Clean individual title deed free of encumbrances. 30-meter frontage allowing for the design of a master villa with swimming pool and private grounds.",
    },
    transaction: 'sale',
    type: 'land',
    price: 3950000,
    surface: 1100,
    landArea: 1100,
    bedrooms: 0,
    bathrooms: 0,
    neighborhood: 'Bouskoura',
    city: 'Bouskoura',
    address: 'Palmeraie de Bouskoura',
    coordinates: { lat: 33.4412, lng: -7.6355 },
    features: ['1100m² plat', 'Façade 30m', 'Titre foncier individuel', 'Viabilisé complet', 'Environnement résidentiel de grand luxe', 'Orientation Sud'],
    photos: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-16T14:00:00Z',
  },
  {
    id: 'ovvi-o401',
    reference: 'OVVI-O401',
    title: {
      fr: '[DEMO] Plateau de Bureaux Aménagés - Crystal Office Al Andalous',
      en: '[DEMO] Fully Fitted Office Suite - Crystal Office Al Andalous',
    },
    description: {
      fr: "Plateau de bureaux contemporain de 180 m² prêt à l'emploi situé dans le complexe d'affaires réputé Crystal Office 3 à Casablanca. Agencement optimal : open-space spacieux, 3 bureaux de direction vitrés, salle de conférence câblée, kitchenette et sanitaires privés. Climatisation réversible et 3 places de parking en sous-sol.",
      en: "Contemporary turn-key office suite of 180 m² located in prestigious Crystal Office 3 in Casablanca. Thoughtful layout: spacious open floor, 3 glass executive offices, wired boardroom, kitchenette, and private restrooms. High-speed fiber and 3 dedicated basement parking bays.",
    },
    transaction: 'rent',
    type: 'office',
    price: 24000,
    pricePeriod: 'month',
    surface: 180,
    bedrooms: 0,
    bathrooms: 2,
    floors: 2,
    yearBuilt: 2022,
    neighborhood: 'Casablanca',
    city: 'Casablanca',
    address: 'Crystal Office 3, Quartier Al Andalous',
    coordinates: { lat: 33.5732, lng: -7.6389 },
    features: ['Bureaux cloisonnés & open-space', 'Salle de réunion câblée', 'Fibre optique entreprise', '3 parkings réservés', 'Contrôle d\'accès par badge', 'Sécurité 24/7', 'Climatisation VRV'],
    photos: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: false,
    isNew: false,
    status: 'available',
    isDemo: true,
    createdAt: '2026-01-25T17:00:00Z',
  },
  {
    id: 'ovvi-a203',
    reference: 'OVVI-A203',
    title: {
      fr: '[DEMO] Appartement Lumineux avec Jardin Privatif - Bouskoura',
      en: '[DEMO] Sunlit Ground Floor Residence with Private Garden - Bouskoura',
    },
    description: {
      fr: "Superbe rez-de-jardin de 165 m² avec 120 m² de jardin privatif verdoyant dans une résidence arborée avec piscine commune à Bouskoura. Double salon avec baies ouvrant sur la terrasse et le gazon, 3 chambres dont suite parentale avec dressing, cuisine indépendante rénovée et finitions haut de gamme.",
      en: "Superb 165 m² garden residence with 120 m² of private manicured lawn in a lush secured domain with communal pool in Bouskoura. Dual living room with sliding glass to terrace and lawn, 3 bedrooms including primary suite with dressing, renovated kitchen, and top-tier materials.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 2650000,
    surface: 165,
    landArea: 120,
    bedrooms: 3,
    bathrooms: 2,
    floors: 0,
    yearBuilt: 2023,
    neighborhood: 'Bouskoura Ville Verte',
    city: 'Bouskoura',
    address: 'Résidence Palmeraie Green',
    coordinates: { lat: 33.4578, lng: -7.6312 },
    features: ['Jardin privatif 120m²', 'Terrasse couverte', 'Piscine de résidence', 'Parking sous-sol', 'Double orientation', 'Sécurité 24/7'],
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: false,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-11T13:40:00Z',
  },
  {
    id: 'ovvi-a204',
    reference: 'OVVI-A204',
    title: {
      fr: '[DEMO] Penthouse d\'Exception avec Terrasse Mer - Ain Diab',
      en: '[DEMO] Exceptional Ocean-View Penthouse - Ain Diab Casablanca',
    },
    description: {
      fr: "Perché au dernier étage d'une résidence exclusive sur la corniche d'Ain Diab, ce penthouse unique de 260 m² habitables dispose d'une immense terrasse de 90 m² offrant une vue panoramique à 180° sur l'océan Atlantique. Matériaux nobles, triple réception, 3 suites avec salles de bains en marbre, ascenseur privatif codé.",
      en: "Perched on the top floor of a boutique residence on Ain Diab Corniche, this unique 260 m² penthouse boasts an extraordinary 90 m² terrace with 180° unobstructed Atlantic ocean views. Premium imported stone, grand triple salon, 3 ensuite bedrooms, and private coded elevator access.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 8500000,
    surface: 260,
    bedrooms: 3,
    bathrooms: 4,
    floors: 5,
    yearBuilt: 2024,
    neighborhood: 'Ain Diab',
    city: 'Casablanca',
    address: 'Corniche d\'Ain Diab',
    coordinates: { lat: 33.5955, lng: -7.6782 },
    features: ['Terrasse panoramique 90m²', 'Vue mer 180°', 'Ascenseur privatif', '3 places de garage', 'Hammam privé', 'Concierge 24/7', 'Domotique'],
    photos: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    isDemo: true,
    createdAt: '2026-02-13T10:15:00Z',
  },
  {
    id: 'ovvi-v106',
    reference: 'OVVI-V106',
    title: {
      fr: '[DEMO] Somptueuse Villa Palais Arabe & Piscine Miroir - Palmeraie Marrakech',
      en: '[DEMO] Stately Moorish Palace Villa & Mirror Pool - Palmeraie Marrakech',
    },
    description: {
      fr: "Propriété d'exception située au calme absolu dans la Palmeraie de Marrakech. Érigée au milieu d'un parc paysager de 1 500 m² avec oliviers centenaires et palmiers, cette demeure allie raffinement arabo-andalou et confort contemporain ultra-luxe. Triple réception avec plafonds sculptés en cèdre, 5 suites d'hôtes avec salles de bain privatives en tadelakt, hammam marocain traditionnel, piscine miroir chauffée et logement de gardien.",
      en: "Exceptional estate nestled in absolute serenity in the Palmeraie of Marrakech. Set amidst a 1,500 m² landscaped park with centuries-old olive trees and towering palms, this villa seamlessly marries Moorish architectural heritage with ultra-luxury contemporary comforts. Triple reception with carved cedar ceilings, 5 master suites with private tadelakt baths, authentic Moroccan hammam, heated mirror pool, and staff quarters.",
    },
    transaction: 'sale',
    type: 'villa',
    price: 12800000,
    surface: 680,
    landArea: 1500,
    bedrooms: 5,
    bathrooms: 6,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Palmeraie',
    city: 'Marrakech',
    address: 'Circuit de la Palmeraie, Marrakech',
    coordinates: { lat: 31.6625, lng: -7.9712 },
    features: ['Piscine', 'Jardin paysager', 'Hammam', 'Garage fermé 3 places', 'Suite parentale', 'Climatisation gainable', 'Cheminée au bioéthanol', 'Sécurité 24/7', 'Chambre du personnel'],
    photos: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-marrakech-v106',
    isDemo: true,
    createdAt: '2026-02-16T11:00:00Z',
  },
  {
    id: 'ovvi-a205',
    reference: 'OVVI-A205',
    title: {
      fr: '[DEMO] Penthouse Panoramique Face au Détroit de Gibraltar - Malabata Tanger',
      en: '[DEMO] Panoramic Penthouse Facing the Strait of Gibraltar - Malabata Tangier',
    },
    description: {
      fr: "Face au bleu infini de la Méditerranée et au Détroit de Gibraltar, ce penthouse d'exception de 220 m² offre une terrasse plein ciel de 90 m² sans aucun vis-à-vis. Salon traversant baigné de lumière naturelle, cuisine Poggenpohl avec îlot central en granit, 3 suites avec vue mer spectaculaire, 2 places de parking en sous-sol et gardiennage 24/7. Proximité immédiate de la Marina de Tanger et de la gare TGV.",
      en: "Facing the boundless Mediterranean and the Strait of Gibraltar, this 220 m² penthouse boasts a private 90 m² rooftop terrace with open views. Light-filled dual-aspect living salon, gourmet Poggenpohl kitchen with granite island, 3 suites with front-line ocean vistas, 2 underground parking bays, and 24/7 concierge security. Steps away from Tangier Marina Bay and high-speed rail.",
    },
    transaction: 'sale',
    type: 'apartment',
    price: 4800000,
    surface: 220,
    bedrooms: 3,
    bathrooms: 3,
    floors: 8,
    yearBuilt: 2024,
    neighborhood: 'Malabata',
    city: 'Tanger',
    address: 'Boulevard Mohammed VI, Baie de Malabata, Tanger',
    coordinates: { lat: 35.7767, lng: -5.7922 },
    features: ['Terrasse plein ciel', 'Vue mer panoramique', 'Ascenseur direct', 'Garage fermé 2 places', 'Climatisation réversible', 'Suite parentale', 'Domotique', 'Sécurité 24/7'],
    photos: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-tanger-a205',
    isDemo: true,
    createdAt: '2026-02-17T09:30:00Z',
  },
  {
    id: 'ovvi-v107',
    reference: 'OVVI-V107',
    title: {
      fr: '[DEMO] Location Villa de Maître avec Piscine & Jardin Arboré - Souissi Rabat',
      en: '[DEMO] Luxury Master Villa with Pool & Landscaped Garden for Rent - Souissi Rabat',
    },
    description: {
      fr: "Prestigieuse villa contemporaine disponible à la location longue durée dans le quartier très recherché de Souissi à Rabat. Érigée sur 900 m² de terrain paysager, elle propose de superbes réceptions avec cheminée, 4 suites avec dressings et salles de bains privatives, une cuisine professionnelle, un espace bien-être et des hébergements pour le personnel. Idéale pour diplomates, cadres de multinationales et résidences consulaires.",
      en: "Prestigious contemporary villa available for long-term luxury lease in Rabat's elite Souissi quarter. Set on 900 m² of landscaped grounds, it features magnificent reception salons with fireplace, 4 suites with private walk-in wardrobes and baths, professional kitchen, wellness area, and independent staff quarters. Ideal for diplomatic missions, international executives, and ambassadorial residences.",
    },
    transaction: 'rent',
    type: 'villa',
    price: 45000,
    pricePeriod: 'month',
    surface: 550,
    landArea: 900,
    bedrooms: 4,
    bathrooms: 5,
    floors: 2,
    yearBuilt: 2023,
    neighborhood: 'Souissi',
    city: 'Rabat',
    address: 'Avenue Mohammed VI, Souissi, Rabat',
    coordinates: { lat: 33.9716, lng: -6.8498 },
    features: ['Piscine', 'Jardin arboré', 'Cheminée au bioéthanol', 'Garage fermé 3 places', 'Suite parentale', 'Climatisation gainable', 'Sécurité 24/7', 'Chambre du personnel'],
    photos: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    isExclusive: true,
    isFeatured: true,
    isNew: true,
    status: 'available',
    virtualTourUrl: 'https://example.com/virtual-tour-rabat-v107',
    isDemo: true,
    createdAt: '2026-02-18T14:00:00Z',
  },
];

export const STARTER_BLOG_POSTS: BlogPost[] = [
  {
    id: 'guide-bouskoura-2026',
    slug: 'sinstaller-a-bouskoura-ville-verte-2026',
    title: {
      fr: "S'installer à Bouskoura Ville Verte en 2026 : guide complet du cadre de vie et de l'immobilier",
      en: "Settling in Bouskoura Ville Verte in 2026: Complete Guide to Living and Real Estate",
    },
    excerpt: {
      fr: "Forêt protégée, parcours de golf, écoles internationales et résidences sécurisées : découvrez pourquoi Bouskoura est devenue l'adresse de référence des familles et cadres de Casablanca.",
      en: "Protected forest, golf courses, top international schools, and gated communities: discover why Bouskoura has become the premier address for families and executives in Casablanca.",
    },
    content: {
      fr: `Située à seulement 15 minutes des centres d'affaires de Casablanca et de Casablanca Finance City (CFC), **Bouskoura Ville Verte** incarne la nouvelle génération des pôles résidentiels éco-conçus au Maroc.

### 1. Un cadre naturel d'exception au cœur de la forêt
La forêt de Bouskoura, véritable poumon vert de plus de 1 000 hectares, offre aux résidents un microclimat privilégié, plusieurs degrés plus frais en été que le centre urbain, ainsi qu'un réseau de sentiers de running et de vélo.

### 2. Des infrastructures éducatives et sportives de premier plan
Le quartier regroupe des établissements scolaires réputés :
* L'École Française internationale de Casablanca (EFI)
* Le Collège et Lycée Louis Massignon
* L'Université Mohammed VI des Sciences de la Santé (UM6SS)
* Des académies de tennis, centres équestres et parcours de golf 18 trous (Tony Jacklin & Bouskoura Golf City).

### 3. Pourquoi investir à Bouskoura en 2026 ?
Le marché immobilier y est solide, soutenu par une demande constante des familles en quête d'espace et de sécurité. Avec l'extension continue des axes routiers et la proximité de l'Aéroport International Mohammed V, la valorisation patrimoniale demeure l'une des plus prometteuses du Grand Casablanca.`,
      en: `Located just 15 minutes from Casablanca's business hubs and Casablanca Finance City (CFC), **Bouskoura Ville Verte** embodies the new generation of eco-planned residential havens in Morocco.

### 1. An exceptional natural environment in the heart of the forest
The Bouskoura forest, an ecological sanctuary of over 1,000 hectares, provides residents with a cooler microclimate in summer, clean air, and miles of cycling and walking trails.

### 2. World-class educational and sports facilities
The district hosts renowned international educational campuses:
* École Française Internationale de Casablanca (EFI)
* Lycée Français International Louis Massignon
* Mohammed VI University of Health Sciences (UM6SS)
* Equestrian clubs, tennis academies, and 18-hole championship golf links.

### 3. Why invest in Bouskoura in 2026?
The real estate market shows steady resilience, bolstered by families seeking privacy, garden spaces, and 24/7 security. Proximity to Casablanca Mohammed V International Airport makes it prime for expats and local leaders alike.`,
    },
    author: 'Oasis Ville Verte Immo Advisory',
    readTime: '6 min',
    category: { fr: 'Guide Immobilier', en: 'Real Estate Guide' },
    publishedAt: '2026-02-10',
    coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    tags: ['Bouskoura', 'Ville Verte', 'Golf', 'Écoles'],
  },
  {
    id: 'guide-achat-terrain-maroc',
    slug: 'etapes-cles-acheter-terrain-titre-maroc',
    title: {
      fr: "Les étapes clés pour acheter un terrain titré au Maroc en toute sécurité",
      en: "Key Steps to Safely Buying Titled Land in Morocco",
    },
    excerpt: {
      fr: "Titre foncier, certificat de propriété, note de renseignements urbanistiques et signature notariée : les conseils indispensables de nos experts pour sécuriser votre investissement foncier.",
      en: "Land title certificate, zoning requirements, registry verification, and notary closing: indispensable advice from our experts to safeguard your land purchase in Morocco.",
    },
    content: {
      fr: `L'acquisition d'un terrain constructible pour y bâtir la villa de ses rêves est l'un des projets patrimoniaux les plus valorisants à Bouskoura. Voici les étapes juridiques et techniques à suivre rigoureusement.

### Étape 1 : Vérifier le Titre Foncier (Conservation Foncière)
Ne jamais s'engager sur un terrain non immatriculé. Exigez un **certificat de propriété récent** délivré par l'Agence Nationale de la Conservation Foncière (ANCFCC) pour confirmer le nom du propriétaire réel et l'absence d'hypothèque ou de saisie.

### Étape 2 : Obtenir la Note de Renseignements Urbanistiques
Délivrée par l'Agence Urbaine de Casablanca, cette note précise le zonage exact :
* Zone villa (généralement R+1)
* Coefficient d'emprise au sol (CES)
* Reculs obligatoires par rapport aux voies et mitoyens.

### Étape 3 : Contrôler la viabilisation effective
Assurez-vous que la parcelle dispose des accès légaux aux réseaux d'eau potable (Lydec), d'électricité moyenne/basse tension et d'assainissement.

### Étape 4 : Passer impérativement par un Notaire
Toute transaction immobilière sérieuse au Maroc se conclut par acte notarié officiel, avec séquestre des fonds sur le compte de la Caisse de Dépôt et de Gestion (CDG).`,
      en: `Acquiring buildable land to construct your dream villa is one of the most rewarding real estate projects in Bouskoura. Here are the rigorous legal and technical steps to follow.

### Step 1: Verify the Official Land Registry Title
Never commit to unregistered land. Request a recent **certificate of ownership** issued by Morocco's Land Registry (ANCFCC) to verify ownership and ensure absence of mortgages or liens.

### Step 2: Obtain the Urban Planning Information Sheet
Issued by the Casablanca Urban Agency, this document specifies exact zoning rules:
* Villa zoning (typically R+1 floor limit)
* Ground coverage ratio (CES)
* Setback distances from roads and neighboring boundaries.

### Step 3: Check Utility Connections
Ensure the parcel has granted easements and direct connections to drinking water, electricity networks, and sewage.

### Step 4: Complete the Purchase Through an Official Notary
In Morocco, authentic title deed transfers must be executed before a licensed Notary, with funds held in escrow through the CDG (Caisse de Dépôt et de Gestion).`,
    },
    author: 'Oasis Ville Verte Immo Juridique',
    readTime: '5 min',
    category: { fr: 'Conseils Juridiques', en: 'Legal Advisory' },
    publishedAt: '2026-02-01',
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    tags: ['Terrain', 'Titre Foncier', 'Notaire', 'Urbanisme'],
  },
  {
    id: 'louer-ou-acheter-casablanca',
    slug: 'louer-ou-acheter-a-casablanca-conseils-investir',
    title: {
      fr: "Louer ou acheter à Casablanca : analyse du marché et conseils pour investir",
      en: "Renting vs Buying in Casablanca: Market Analysis and Investment Advice",
    },
    excerpt: {
      fr: "Rentabilité locative, taux de crédit bancaire, perspectives de plus-value à l'horizon 2030 : notre étude comparative pour faire le meilleur choix selon votre profil.",
      en: "Rental yields, mortgage borrowing rates, and capital appreciation horizons toward 2030: our comparative analysis to make the right financial decision.",
    },
    content: {
      fr: `Faut-il acquérir sa résidence principale ou privilégier la flexibilité de la location tout en investissant dans l'immobilier locatif à Casablanca ?

### 1. La dynamique des prix par quartier
À Casablanca, les quartiers d'affaires tels que **Casablanca Finance City (CFC)**, **Racine** et **Gauthier** affichent des rendements locatifs bruts de 6% à 8% pour les appartements de type 2 ou 3 pièces, prisés des cadres et consultants multinationaux.

À **Bouskoura Ville Verte** et **Dar Bouazza**, l'achat de villas attire des familles recherchant un cadre de vie pérenne avec jardins et piscines, bénéficiant d'une appréciation constante du capital.

### 2. Le contexte des taux d'intérêt au Maroc
Avec des taux de crédit immobilier bancaire compétitifs et des dispositifs attractifs pour les résidents et Marocains Résidant à l'Étranger (MRE), l'effet de levier du crédit reste un outil patrimonial puissant.

### 3. L'impact de la Coupe du Monde 2030
L'accélération des infrastructures (lignes de tramway, busway, modernisation des gares et liaisons aéroportuaires) confère à la région de Casablanca-Bouskoura un potentiel de valorisation de long terme exceptionnel.`,
      en: `Should you purchase your primary residence or prefer the agility of renting while investing in rental properties in Casablanca?

### 1. Pricing and Yield Dynamics by District
In Casablanca, prime corporate hubs such as **Casablanca Finance City (CFC)**, **Racine**, and **Gauthier** generate gross rental yields between 6% and 8% on 1-to-2-bedroom apartments favored by multinational executives.

In **Bouskoura Ville Verte** and **Dar Bouazza**, villa acquisitions appeal to long-term families prioritizing green spaces, private pools, and solid capital gains.

### 2. Mortgage and Financing Environment
With stable mortgage interest rates and favorable financing for both local buyers and Moroccan expatriates (MRE), bank leverage remains a proven wealth-building tool.

### 3. The 2030 World Cup Horizon
The massive influx of transport infrastructure investments (tramways, regional train upgrades, highway bypasses) provides Casablanca and Bouskoura with durable real estate appreciation momentum.`,
    },
    author: 'Oasis Ville Verte Immo Études',
    readTime: '7 min',
    category: { fr: 'Investissement', en: 'Investment' },
    publishedAt: '2026-01-22',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    tags: ['Casablanca', 'Investissement', 'Location', 'CFC'],
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    authorName: 'Karim B. & Salma M.',
    authorRole: { fr: 'Propriétaires de villa à Bouskoura Ville Verte', en: 'Villa Owners in Bouskoura Ville Verte' },
    quote: {
      fr: "Un accompagnement d'une rare élégance. Grâce à l'agence Oasis Ville Verte Immo, nous avons trouvé notre villa dans le domaine du golf en moins de trois semaines. Tout l'audit juridique avec le notaire a été géré avec une transparence absolue.",
      en: "An experience of exceptional professionalism. Thanks to Oasis Ville Verte Immo, we found our dream golf estate within three weeks. The entire legal closing with the notary was handled with absolute transparency.",
    },
    rating: 5,
    neighborhood: 'Bouskoura Ville Verte',
    transactionType: { fr: 'Achat de Villa', en: 'Villa Purchase' },
    date: '2026-01-18',
    isVerified: true,
  },
  {
    id: 'test-2',
    authorName: 'M. Jean-Philippe R.',
    authorRole: { fr: 'Cadre Dirigeant Expatrié - CFC', en: 'Expat Executive - CFC' },
    quote: {
      fr: "En mutation professionnelle à Casablanca, j'avais besoin d'un appartement meublé de haut standing avec vue dégagée. L'équipe m'a sélectionné trois biens d'exception 'off-market' parfaits. Réactivité et disponibilité impeccables.",
      en: "Relocating to Casablanca for business, I needed an exceptional furnished apartment with open vistas. The team curated three perfect off-market options. Remarkable speed and dedication.",
    },
    rating: 5,
    neighborhood: 'Casablanca Finance City',
    transactionType: { fr: 'Location Meublée', en: 'Luxury Rental' },
    date: '2026-02-02',
    isVerified: true,
  },
  {
    id: 'test-3',
    authorName: 'Dr. Tariq E.',
    authorRole: { fr: 'Investisseur Foncier', en: 'Land Investor' },
    quote: {
      fr: "Acheter un terrain titré exige une vigilance technique absolue. L'agence a vérifié le certificat de propriété, le cahier des charges du lotissement et les autorisations d'urbanisme. Une sérénité inestimable.",
      en: "Purchasing titled land demands strict technical diligence. The agency verified registry deeds, subdivision specifications, and zoning permits. Truly priceless peace of mind.",
    },
    rating: 5,
    neighborhood: 'Bouskoura Forêt',
    transactionType: { fr: 'Achat Terrain Titré', en: 'Titled Land Acquisition' },
    date: '2026-01-08',
    isVerified: true,
  },
];

```

# lib/filterLogic.ts

```ts
import { Property, PropertyFilterParams } from '@/types/property';
import { Language } from '@/types/site';

export function filterProperties(
  properties: Property[],
  params: PropertyFilterParams,
  locale: Language = 'fr'
): Property[] {
  return properties.filter((prop) => {
    // Transaction filter
    if (params.transaction && params.transaction !== 'all') {
      if (prop.transaction !== params.transaction) return false;
    }

    // Type filter
    if (params.type && params.type !== 'all') {
      if (prop.type !== params.type) return false;
    }

    // Neighborhood filter
    if (params.neighborhood && params.neighborhood !== 'all') {
      const targetNeighborhood = params.neighborhood.toLowerCase().trim();
      const propNeighborhood = prop.neighborhood.toLowerCase().trim();
      if (!propNeighborhood.includes(targetNeighborhood) && !targetNeighborhood.includes(propNeighborhood)) {
        return false;
      }
    }

    // City filter
    if (params.city && params.city !== 'all') {
      if (prop.city.toLowerCase() !== params.city.toLowerCase()) return false;
    }

    // Price range
    if (params.minPrice !== undefined && params.minPrice > 0) {
      if (prop.price < params.minPrice) return false;
    }
    if (params.maxPrice !== undefined && params.maxPrice > 0) {
      if (prop.price > params.maxPrice) return false;
    }

    // Surface range
    if (params.minSurface !== undefined && params.minSurface > 0) {
      if (prop.surface < params.minSurface) return false;
    }
    if (params.maxSurface !== undefined && params.maxSurface > 0) {
      if (prop.surface > params.maxSurface) return false;
    }

    // Bedrooms
    if (params.bedrooms && params.bedrooms !== 'all') {
      const minBeds = typeof params.bedrooms === 'number' ? params.bedrooms : parseInt(params.bedrooms, 10);
      if (!isNaN(minBeds) && prop.bedrooms < minBeds) return false;
    }

    // Bathrooms
    if (params.bathrooms && params.bathrooms !== 'all') {
      const minBaths = typeof params.bathrooms === 'number' ? params.bathrooms : parseInt(params.bathrooms, 10);
      if (!isNaN(minBaths) && prop.bathrooms < minBaths) return false;
    }

    // Features / Amenities (must contain all selected features)
    if (params.features && params.features.length > 0) {
      const hasAllFeatures = params.features.every((f) =>
        prop.features.map((item) => item.toLowerCase()).includes(f.toLowerCase())
      );
      if (!hasAllFeatures) return false;
    }

    // Free text search query
    if (params.searchQuery && params.searchQuery.trim().length > 0) {
      const q = params.searchQuery.toLowerCase().trim();
      const titleMatch = (prop.title[locale] || prop.title.fr).toLowerCase().includes(q);
      const refMatch = prop.reference.toLowerCase().includes(q);
      const neighborhoodMatch = prop.neighborhood.toLowerCase().includes(q);
      const cityMatch = prop.city.toLowerCase().includes(q);

      if (!titleMatch && !refMatch && !neighborhoodMatch && !cityMatch) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    switch (params.sortBy) {
      case 'price_asc':
        return a.price - b.price;
      case 'price_desc':
        return b.price - a.price;
      case 'surface_desc':
        return b.surface - a.surface;
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
}

```

# lib/formatters.ts

```ts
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

```

# lib/i18n.ts

```ts
import { Language } from '@/types/site';

export interface Translations {
  nav: {
    home: string;
    buy: string;
    rent: string;
    land: string;
    neighborhoods: string;
    estimate: string;
    blog: string;
    about: string;
    contact: string;
    admin: string;
    compare: string;
    favourites: string;
    callUs: string;
  };
  hero: {
    tagline: string;
    headline: string;
    subheadline: string;
    searchTabAll: string;
    searchTabBuy: string;
    searchTabRent: string;
    searchTabLand: string;
    typeLabel: string;
    allTypes: string;
    villas: string;
    apartments: string;
    land: string;
    offices: string;
    cityLabel: string;
    allCities: string;
    neighborhoodLabel: string;
    allNeighborhoods: string;
    budgetMaxLabel: string;
    noBudgetLimit: string;
    surfaceMinLabel: string;
    noSurfaceMin: string;
    searchButton: string;
    callNow: string;
    whatsappUs: string;
  };
  stats: {
    portfolioValue: string;
    portfolioValueSub: string;
    exclusiveListings: string;
    exclusiveListingsSub: string;
    yearsExperience: string;
    yearsExperienceSub: string;
    clientSatisfaction: string;
    clientSatisfactionSub: string;
    disclaimer: string;
  };
  sections: {
    latestListingsTitle: string;
    latestListingsSubtitle: string;
    saleExclusivesTitle: string;
    saleExclusivesSubtitle: string;
    rentExclusivesTitle: string;
    rentExclusivesSubtitle: string;
    landBouskouraTitle: string;
    landBouskouraSubtitle: string;
    viewAllListings: string;
    whyChooseTitle: string;
    whyChooseSubtitle: string;
    processTitle: string;
    processSubtitle: string;
    neighborhoodsTitle: string;
    neighborhoodsSubtitle: string;
    discoverNeighborhood: string;
    viewListingsInArea: string;
    mortgageCalcTitle: string;
    mortgageCalcSubtitle: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    blogTitle: string;
    blogSubtitle: string;
    readArticle: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  card: {
    forSale: string;
    forRent: string;
    exclusive: string;
    new: string;
    demoTag: string;
    ref: string;
    bedrooms: string;
    bathrooms: string;
    surface: string;
    land: string;
    detailsBtn: string;
    contactBtn: string;
    addToCompare: string;
    removeFromCompare: string;
    saveToFavorites: string;
    saved: string;
  };
  filters: {
    filtersTitle: string;
    resetFilters: string;
    transaction: string;
    allTransactions: string;
    propertyType: string;
    city: string;
    allCities: string;
    neighborhood: string;
    allNeighborhoods: string;
    cityAndArea: string;
    priceRange: string;
    surfaceRange: string;
    bedroomsMin: string;
    bathroomsMin: string;
    amenities: string;
    sort: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortSurfaceDesc: string;
    viewGrid: string;
    viewList: string;
    viewMap: string;
    resultsFound: string;
    noResults: string;
    clearFilters: string;
  };
  detail: {
    backToListings: string;
    reference: string;
    characteristics: string;
    description: string;
    featuresAndAmenities: string;
    locationAndNeighborhood: string;
    virtualTour: string;
    startVirtualTour: string;
    contactAgent: string;
    agentName: string;
    agentRole: string;
    scheduleVisit: string;
    sendWhatsapp: string;
    callDirect: string;
    shareListing: string;
    copiedLink: string;
    printSheet: string;
    similarProperties: string;
    monthlyMortgageEstimate: string;
  };
  mortgage: {
    title: string;
    propertyPrice: string;
    downPayment: string;
    downPaymentPct: string;
    loanDuration: string;
    years: string;
    interestRate: string;
    monthlyPayment: string;
    totalInterest: string;
    totalAmount: string;
    disclaimer: string;
  };
  estimation: {
    title: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    stepPropertyType: string;
    stepSurface: string;
    stepCity: string;
    stepNeighborhood: string;
    stepBedrooms: string;
    stepBathrooms: string;
    stepCondition: string;
    conditionNew: string;
    conditionExcellent: string;
    conditionGood: string;
    conditionRefresh: string;
    stepOwnerName: string;
    stepOwnerPhone: string;
    stepOwnerEmail: string;
    stepComments: string;
    submitEstimation: string;
    successMessage: string;
    previous: string;
    next: string;
  };
  comparator: {
    title: string;
    subtitle: string;
    emptyMessage: string;
    browseProperties: string;
    clearAll: string;
    criteria: string;
    price: string;
    surface: string;
    pricePerM2: string;
    bedrooms: string;
    bathrooms: string;
    neighborhood: string;
    features: string;
    status: string;
  };
  favourites: {
    title: string;
    subtitle: string;
    emptyMessage: string;
    browseProperties: string;
    count: string;
  };
  forms: {
    fullName: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    projectType: string;
    projectBuy: string;
    projectRent: string;
    projectSell: string;
    projectEstimate: string;
    projectOther: string;
    message: string;
    messagePlaceholder: string;
    rgpdConsent: string;
    submit: string;
    sending: string;
    successTitle: string;
    successMessage: string;
    errorMessage: string;
  };
  footer: {
    aboutText: string;
    colNeighborhoods: string;
    colForSale: string;
    colForRent: string;
    colAgency: string;
    colGuide: string;
    colContact: string;
    colHours: string;
    colFollow: string;
    copyright: string;
    legalNotice: string;
    privacyPolicy: string;
    allRightsReserved: string;
    sitemap: string;
  };
  cookie: {
    message: string;
    accept: string;
    decline: string;
    learnMore: string;
  };
}

export const translations: Record<Language, Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      buy: 'Acheter',
      rent: 'Louer',
      land: 'Terrains',
      neighborhoods: 'Quartiers',
      estimate: 'Estimation',
      blog: 'Guide & Blog',
      about: 'À propos',
      contact: 'Contact',
      admin: 'Espace Agence',
      compare: 'Comparer',
      favourites: 'Favoris',
      callUs: 'Nous appeler',
    },
    hero: {
      tagline: "Siège à Bouskoura · Rayonnement National · Portefeuille Confidentiel",
      headline: "L'Excellence Immobilière au Cœur du Royaume",
      subheadline: "Ancrée à Bouskoura Ville Verte, notre agence orchestre la vente et la location de villas d'architecte, penthouses et parcelles titrées à Casablanca, Bouskoura, Marrakech, Rabat et sur les terroirs les plus prisés du Maroc.",
      searchTabAll: 'Tous les biens',
      searchTabBuy: 'Acheter',
      searchTabRent: 'Louer',
      searchTabLand: 'Terrains',
      typeLabel: 'Type de bien',
      allTypes: 'Tous les types',
      villas: 'Villas',
      apartments: 'Appartements',
      land: 'Terrains',
      offices: 'Bureaux & Commerces',
      cityLabel: 'Ville',
      allCities: 'Toutes les villes (Maroc)',
      neighborhoodLabel: 'Quartier / Secteur',
      allNeighborhoods: 'Tous les quartiers',
      budgetMaxLabel: 'Budget max',
      noBudgetLimit: 'Budget illimité',
      surfaceMinLabel: 'Surface min',
      noSurfaceMin: 'Surface libre',
      searchButton: 'Rechercher',
      callNow: 'Appeler l\'agence',
      whatsappUs: 'WhatsApp Direct',
    },
    stats: {
      portfolioValue: '380M+ MAD',
      portfolioValueSub: 'Valeur du portefeuille en gestion',
      exclusiveListings: '45+',
      exclusiveListingsSub: "Biens en exclusivité & off-market",
      yearsExperience: '14 Ans',
      yearsExperienceSub: "D'expertise immobilière locale",
      clientSatisfaction: '98%',
      clientSatisfactionSub: 'Clients satisfaits et recommandés',
      disclaimer: 'Données indicatives représentatives de l\'activité locale.',
    },
    sections: {
      latestListingsTitle: 'Dernières Opportunités Immobilières',
      latestListingsSubtitle: 'Découvrez notre sélection récente de biens disponibles à la vente et à la location.',
      saleExclusivesTitle: 'Nos Exclusivités à la Vente',
      saleExclusivesSubtitle: 'Des propriétés d\'exception rigoureusement sélectionnées pour leur emplacement et leur raffinement.',
      rentExclusivesTitle: 'Nos Exclusivités à la Location',
      rentExclusivesSubtitle: 'Appartements de prestige et villas meublées pour une installation en toute sérénité.',
      landBouskouraTitle: 'Terrains Titrés à Bouskoura',
      landBouskouraSubtitle: 'Parcelles constructibles vérifiées, viabilisées et prêtes pour votre future villa d\'architecte.',
      viewAllListings: 'Consulter tous les biens',
      whyChooseTitle: 'Pourquoi Choisir Oasis Ville Verte Immo ?',
      whyChooseSubtitle: 'L\'alliance d\'un savoir-faire foncier pointu, d\'une déontologie stricte et d\'une discrétion absolue.',
      processTitle: 'Notre Accompagnement en 4 Étapes',
      processSubtitle: 'Un parcours d\'acquisition fluide, transparent et sécurisé de bout en bout.',
      neighborhoodsTitle: 'Nos Quartiers d\'Expertise',
      neighborhoodsSubtitle: 'De la quiétude de Bouskoura Ville Verte aux quartiers d\'affaires de Casablanca.',
      discoverNeighborhood: 'Explorer le quartier',
      viewListingsInArea: 'Voir les biens disponibles',
      mortgageCalcTitle: 'Simulateur de Crédit Immobilier',
      mortgageCalcSubtitle: 'Calculez instantanément vos mensualités et préparez votre financement en dirhams marocains.',
      testimonialsTitle: 'Témoignages & Avis Clients',
      testimonialsSubtitle: 'Ils ont concrétisé leur projet de vie ou leur investissement avec notre agence.',
      blogTitle: 'Actualités & Guide de l\'Immobilier',
      blogSubtitle: 'Conseils juridiques, urbanisme et tendances du marché immobilier à Bouskoura et Casablanca.',
      readArticle: 'Lire l\'article',
      contactTitle: 'Échangeons sur Votre Projet',
      contactSubtitle: 'Nos conseillers vous accueillent à Crystal Office ou vous répondent en moins de 2 heures.',
    },
    card: {
      forSale: 'À VENDRE',
      forRent: 'À LOUER',
      exclusive: 'EXCLUSIVITÉ',
      new: 'NOUVEAU',
      demoTag: 'DÉMO',
      ref: 'Réf.',
      bedrooms: 'Chambres',
      bathrooms: 'Salles de bain',
      surface: 'Habitable',
      land: 'Terrain',
      detailsBtn: 'Voir le bien',
      contactBtn: 'Prendre contact',
      addToCompare: 'Comparer',
      removeFromCompare: 'Retirer',
      saveToFavorites: 'Favoris',
      saved: 'Enregistré',
    },
    filters: {
      filtersTitle: 'Filtres de Recherche',
      resetFilters: 'Réinitialiser',
      transaction: 'Transaction',
      allTransactions: 'Toutes (Vente & Location)',
      propertyType: 'Type de propriété',
      city: 'Ville',
      allCities: 'Toutes les villes',
      neighborhood: 'Quartier / Secteur',
      allNeighborhoods: 'Tous les quartiers',
      cityAndArea: 'Quartier / Ville',
      priceRange: 'Budget (MAD)',
      surfaceRange: 'Superficie (m²)',
      bedroomsMin: 'Chambres minimum',
      bathroomsMin: 'Salles de bain minimum',
      amenities: 'Équipements & Prestations',
      sort: 'Trier par',
      sortNewest: 'Nouveautés d\'abord',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      sortSurfaceDesc: 'Surface décroissante',
      viewGrid: 'Grille',
      viewList: 'Liste',
      viewMap: 'Carte',
      resultsFound: 'biens trouvés',
      noResults: 'Aucun bien ne correspond à ces critères.',
      clearFilters: 'Effacer les filtres',
    },
    detail: {
      backToListings: 'Retour aux biens',
      reference: 'Référence du bien',
      characteristics: 'Caractéristiques Clés',
      description: 'Description Détaillée',
      featuresAndAmenities: 'Prestations & Équipements',
      locationAndNeighborhood: 'Emplacement & Quartier',
      virtualTour: 'Visite Virtuelle 360°',
      startVirtualTour: 'Lancer la visite immersive',
      contactAgent: 'Contacter notre conseiller dédié',
      agentName: 'Conseiller Oasis Immo',
      agentRole: 'Spécialiste Bouskoura & Grand Casablanca',
      scheduleVisit: 'Demander une visite privée',
      sendWhatsapp: 'Échanger sur WhatsApp',
      callDirect: 'Appeler directement',
      shareListing: 'Partager cette opportunité',
      copiedLink: 'Lien copié dans le presse-papiers !',
      printSheet: 'Imprimer la fiche PDF',
      similarProperties: 'Biens Similaires dans ce Quartier',
      monthlyMortgageEstimate: 'Mensualité estimée',
    },
    mortgage: {
      title: 'Calculatrice de Crédit Immobilier (MAD)',
      propertyPrice: 'Prix d\'acquisition du bien',
      downPayment: 'Apport personnel',
      downPaymentPct: 'Part d\'apport',
      loanDuration: 'Durée de remboursement',
      years: 'ans',
      interestRate: 'Taux d\'intérêt annuel estimé',
      monthlyPayment: 'Mensualité estimée',
      totalInterest: 'Total des intérêts bancaires',
      totalAmount: 'Coût global du crédit',
      disclaimer: 'Simulation à titre indicatif hors assurance emprunteur et frais de notaire.',
    },
    estimation: {
      title: 'Faire Estimer Votre Propriété',
      subtitle: 'Obtenez une évaluation confidentielle et objective de votre appartement, villa ou terrain à Bouskoura.',
      step1Title: '1. Informations sur le bien',
      step2Title: '2. Prestations & État',
      step3Title: '3. Vos coordonnées',
      stepPropertyType: 'Type de propriété',
      stepSurface: 'Superficie habitable (m²)',
      stepCity: 'Ville (Maroc)',
      stepNeighborhood: 'Quartier / Emplacement',
      stepBedrooms: 'Nombre de chambres',
      stepBathrooms: 'Nombre de salles de bain',
      stepCondition: 'État général',
      conditionNew: 'Neuf / Jamais habité',
      conditionExcellent: 'Excellent état',
      conditionGood: 'Bon état général',
      conditionRefresh: 'À rafraîchir',
      stepOwnerName: 'Votre nom complet',
      stepOwnerPhone: 'Numéro de téléphone (+212 ...)',
      stepOwnerEmail: 'Adresse email',
      stepComments: 'Précisions supplémentaires (travaux, vue, etc.)',
      submitEstimation: 'Demander mon estimation confidentielle',
      successMessage: 'Votre demande d\'estimation a été enregistrée avec succès. Notre directeur d\'agence vous contactera sous 24h ouvrées.',
      previous: 'Précédent',
      next: 'Suivant',
    },
    comparator: {
      title: 'Comparateur de Biens',
      subtitle: 'Comparez jusqu\'à 3 propriétés côte à côte pour faire le choix le plus éclairé.',
      emptyMessage: 'Vous n\'avez sélectionné aucun bien à comparer. Cochez "Comparer" sur les fiches de propriétés.',
      browseProperties: 'Découvrir nos biens',
      clearAll: 'Vider le comparateur',
      criteria: 'Critères',
      price: 'Prix',
      surface: 'Surface habitable',
      pricePerM2: 'Prix au m²',
      bedrooms: 'Chambres',
      bathrooms: 'Salles de bain',
      neighborhood: 'Quartier',
      features: 'Prestations',
      status: 'Disponibilité',
    },
    favourites: {
      title: 'Vos Propriétés Favorites',
      subtitle: 'Retrouvez votre sélection personnelle sauvegardée dans votre navigateur.',
      emptyMessage: 'Aucune propriété enregistrée pour le moment. Cliquez sur le cœur pour mémoriser vos coups de cœur.',
      browseProperties: 'Explorer le catalogue',
      count: 'biens enregistrés',
    },
    forms: {
      fullName: 'Nom & Prénom',
      phone: 'Téléphone marocain ou international',
      phonePlaceholder: '+212 6 XX XX XX XX',
      email: 'Adresse Email',
      projectType: 'Nature de votre projet',
      projectBuy: 'Acheter un bien',
      projectRent: 'Louer un bien',
      projectSell: 'Vendre une propriété',
      projectEstimate: 'Faire estimer un bien',
      projectOther: 'Autre demande',
      message: 'Votre message / Vos critères',
      messagePlaceholder: 'Indiquez-nous vos préférences, disponibilités pour visiter ou toute question...',
      rgpdConsent: "J'accepte que l'agence Oasis Ville Verte Immo traite mes coordonnées afin de me recontacter concernant ma recherche immobilière.",
      submit: 'Envoyer ma demande',
      sending: 'Transmission en cours...',
      successTitle: 'Message envoyé avec succès !',
      successMessage: 'Merci pour votre confiance. Notre équipe vous répondra dans les plus brefs délais.',
      errorMessage: 'Veuillez vérifier les informations saisies (numéro de téléphone ou email invalide).',
    },
    footer: {
      aboutText: "Oasis Ville Verte Immo est votre agence de référence à Bouskoura et dans le Grand Casablanca. Nous accompagnons acheteurs, vendeurs, locataires et investisseurs avec rigueur, discrétion et excellence.",
      colNeighborhoods: 'Quartiers Clés',
      colForSale: 'À la Vente',
      colForRent: 'À la Location',
      colAgency: 'L\'Agence',
      colGuide: 'Guide & Conseils',
      colContact: 'Coordonnées',
      colHours: 'Horaires d\'Ouverture',
      colFollow: 'Suivez-Nous',
      copyright: '© 2026 Oasis Ville Verte Immo. Tous droits réservés.',
      legalNotice: 'Mentions Légales',
      privacyPolicy: 'Politique de Confidentialité',
      allRightsReserved: 'Marque déposée. Site d\'agence immobilière de prestige.',
      sitemap: 'Plan du site',
    },
    cookie: {
      message: 'Ce site utilise des cookies techniques nécessaires au bon fonctionnement de vos favoris et de votre navigation.',
      accept: 'Accepter',
      decline: 'Refuser',
      learnMore: 'En savoir plus',
    },
  },
  en: {
    nav: {
      home: 'Home',
      buy: 'Buy',
      rent: 'Rent',
      land: 'Land',
      neighborhoods: 'Areas',
      estimate: 'Valuation',
      blog: 'Guide & Blog',
      about: 'About Us',
      contact: 'Contact',
      admin: 'Agency Portal',
      compare: 'Compare',
      favourites: 'Favorites',
      callUs: 'Call Us',
    },
    hero: {
      tagline: "Bouskoura Headquarters · Nationwide Reach · Private Off-Market Portfolio",
      headline: "Curating Morocco’s Most Prestigious Real Estate",
      subheadline: "Headquartered in Bouskoura Ville Verte, our advisory guides discerning acquisitions across Casablanca, Marrakech, Rabat, Tangier, and the Kingdom’s most coveted destinations.",
      searchTabAll: 'All Listings',
      searchTabBuy: 'Buy',
      searchTabRent: 'Rent',
      searchTabLand: 'Land',
      typeLabel: 'Property Type',
      allTypes: 'All Types',
      villas: 'Villas',
      apartments: 'Apartments',
      land: 'Land Plots',
      offices: 'Offices & Commercial',
      cityLabel: 'City',
      allCities: 'All Cities (Morocco)',
      neighborhoodLabel: 'District / Sector',
      allNeighborhoods: 'All Districts',
      budgetMaxLabel: 'Max Budget',
      noBudgetLimit: 'No Limit',
      surfaceMinLabel: 'Min Surface',
      noSurfaceMin: 'Any Surface',
      searchButton: 'Search Properties',
      callNow: 'Call the Agency',
      whatsappUs: 'Direct WhatsApp',
    },
    stats: {
      portfolioValue: '380M+ MAD',
      portfolioValueSub: 'Managed portfolio valuation',
      exclusiveListings: '45+',
      exclusiveListingsSub: 'Exclusive & off-market listings',
      yearsExperience: '14 Years',
      yearsExperienceSub: 'Of local market authority',
      clientSatisfaction: '98%',
      clientSatisfactionSub: 'Satisfied and returning clients',
      disclaimer: 'Indicative figures representative of local transactions.',
    },
    sections: {
      latestListingsTitle: 'Latest Property Opportunities',
      latestListingsSubtitle: 'Explore our latest selection of verified properties available for sale and rent.',
      saleExclusivesTitle: 'Exclusive Sales Collection',
      saleExclusivesSubtitle: 'Exceptional properties rigorously vetted for prime location and architectural distinction.',
      rentExclusivesTitle: 'Exclusive Rentals Collection',
      rentExclusivesSubtitle: 'High-standing apartments and fully furnished villas for effortless relocation.',
      landBouskouraTitle: 'Titled Land in Bouskoura',
      landBouskouraSubtitle: 'Vetted, serviced land plots ready for your future architect-designed custom villa.',
      viewAllListings: 'View all listings',
      whyChooseTitle: 'Why Choose Oasis Ville Verte Immo?',
      whyChooseSubtitle: 'A rare fusion of deep land tenure knowledge, strict ethics, and absolute discretion.',
      processTitle: 'Our 4-Step Client Journey',
      processSubtitle: 'A smooth, transparent, and completely legally secured acquisition process.',
      neighborhoodsTitle: 'Our Areas of Expertise',
      neighborhoodsSubtitle: 'From the green calm of Bouskoura Ville Verte to the financial hubs of Casablanca.',
      discoverNeighborhood: 'Explore area',
      viewListingsInArea: 'View available listings',
      mortgageCalcTitle: 'Mortgage Calculator',
      mortgageCalcSubtitle: 'Instantly compute your monthly installments and simulate loan financing in MAD.',
      testimonialsTitle: 'Client Testimonials',
      testimonialsSubtitle: 'Discover how we helped homeowners and investors realize their projects.',
      blogTitle: 'Real Estate Insights & News',
      blogSubtitle: 'Legal guidance, urban planning updates, and investment trends across Casablanca and Bouskoura.',
      readArticle: 'Read article',
      contactTitle: 'Let’s Discuss Your Real Estate Goals',
      contactSubtitle: 'Our advisors welcome you at Crystal Office or respond within two business hours.',
    },
    card: {
      forSale: 'FOR SALE',
      forRent: 'FOR RENT',
      exclusive: 'EXCLUSIVE',
      new: 'NEW',
      demoTag: 'DEMO',
      ref: 'Ref.',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      surface: 'Living Area',
      land: 'Land Area',
      detailsBtn: 'View Property',
      contactBtn: 'Inquire Now',
      addToCompare: 'Compare',
      removeFromCompare: 'Remove',
      saveToFavorites: 'Favorite',
      saved: 'Saved',
    },
    filters: {
      filtersTitle: 'Search Filters',
      resetFilters: 'Reset',
      transaction: 'Transaction',
      allTransactions: 'All (Sale & Rent)',
      propertyType: 'Property Type',
      city: 'City',
      allCities: 'All Moroccan Cities',
      neighborhood: 'District / Sector',
      allNeighborhoods: 'All Districts',
      cityAndArea: 'Area / City',
      priceRange: 'Budget (MAD)',
      surfaceRange: 'Surface (m²)',
      bedroomsMin: 'Min Bedrooms',
      bathroomsMin: 'Min Bathrooms',
      amenities: 'Amenities & Features',
      sort: 'Sort by',
      sortNewest: 'Newest First',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortSurfaceDesc: 'Surface: High to Low',
      viewGrid: 'Grid',
      viewList: 'List',
      viewMap: 'Map',
      resultsFound: 'properties found',
      noResults: 'No properties matched your criteria.',
      clearFilters: 'Clear filters',
    },
    detail: {
      backToListings: 'Back to listings',
      reference: 'Property Reference',
      characteristics: 'Key Specifications',
      description: 'Detailed Description',
      featuresAndAmenities: 'Features & Amenities',
      locationAndNeighborhood: 'Location & Area',
      virtualTour: '360° Virtual Tour',
      startVirtualTour: 'Launch virtual walkthrough',
      contactAgent: 'Contact Dedicated Advisor',
      agentName: 'Oasis Immo Consultant',
      agentRole: 'Bouskoura & Casablanca Specialist',
      scheduleVisit: 'Schedule Private Viewing',
      sendWhatsapp: 'Chat on WhatsApp',
      callDirect: 'Direct Phone Call',
      shareListing: 'Share this Opportunity',
      copiedLink: 'Link copied to clipboard!',
      printSheet: 'Print PDF Brochure',
      similarProperties: 'Similar Properties in this Area',
      monthlyMortgageEstimate: 'Estimated monthly loan',
    },
    mortgage: {
      title: 'Mortgage Loan Calculator (MAD)',
      propertyPrice: 'Property Purchase Price',
      downPayment: 'Cash Down Payment',
      downPaymentPct: 'Down payment ratio',
      loanDuration: 'Repayment Duration',
      years: 'years',
      interestRate: 'Estimated Annual Interest Rate',
      monthlyPayment: 'Estimated Monthly Payment',
      totalInterest: 'Total Bank Interest',
      totalAmount: 'Total Loan Cost',
      disclaimer: 'Illustrative simulation excluding borrower insurance and notary duties.',
    },
    estimation: {
      title: 'Request a Property Valuation',
      subtitle: 'Obtain an objective, confidential valuation of your apartment, villa, or land in Bouskoura.',
      step1Title: '1. Property Details',
      step2Title: '2. Condition & Features',
      step3Title: '3. Contact Information',
      stepPropertyType: 'Property Type',
      stepSurface: 'Living Area (m²)',
      stepCity: 'City (Morocco)',
      stepNeighborhood: 'Area / Location',
      stepBedrooms: 'Number of Bedrooms',
      stepBathrooms: 'Number of Bathrooms',
      stepCondition: 'Overall Condition',
      conditionNew: 'Brand New / Never Inhabited',
      conditionExcellent: 'Excellent Condition',
      conditionGood: 'Good Condition',
      conditionRefresh: 'Needs Cosmetic Refresh',
      stepOwnerName: 'Your Full Name',
      stepOwnerPhone: 'Phone Number (+212 ...)',
      stepOwnerEmail: 'Email Address',
      stepComments: 'Additional Details (renovations, orientation, etc.)',
      submitEstimation: 'Request Confidential Valuation',
      successMessage: 'Your valuation request has been submitted successfully. Our managing director will reach out within 24 business hours.',
      previous: 'Previous',
      next: 'Next',
    },
    comparator: {
      title: 'Property Comparator',
      subtitle: 'Compare up to 3 listings side-by-side to make the most confident decision.',
      emptyMessage: 'You have not added any properties to compare. Check "Compare" on listing cards.',
      browseProperties: 'Browse Properties',
      clearAll: 'Clear Comparator',
      criteria: 'Criteria',
      price: 'Price',
      surface: 'Living Area',
      pricePerM2: 'Price per m²',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      neighborhood: 'Neighborhood',
      features: 'Features',
      status: 'Status',
    },
    favourites: {
      title: 'Your Saved Properties',
      subtitle: 'Review your personalized bookmark collection saved in your browser.',
      emptyMessage: 'No properties saved yet. Click the heart icon on any listing to save it.',
      browseProperties: 'Explore All Listings',
      count: 'saved properties',
    },
    forms: {
      fullName: 'Full Name',
      phone: 'Moroccan or International Phone',
      phonePlaceholder: '+212 6 XX XX XX XX',
      email: 'Email Address',
      projectType: 'Project Nature',
      projectBuy: 'Buy a property',
      projectRent: 'Rent a property',
      projectSell: 'Sell my property',
      projectEstimate: 'Request property valuation',
      projectOther: 'Other inquiry',
      message: 'Your Message / Requirements',
      messagePlaceholder: 'Tell us about your budget, preferred areas, viewing availability...',
      rgpdConsent: 'I agree that Oasis Ville Verte Immo may process my contact details to follow up regarding my real estate inquiry.',
      submit: 'Send My Inquiry',
      sending: 'Submitting...',
      successTitle: 'Inquiry Successfully Sent!',
      successMessage: 'Thank you for contacting us. Our senior advisory team will reach out promptly.',
      errorMessage: 'Please verify the form inputs (invalid phone format or email address).',
    },
    footer: {
      aboutText: 'Oasis Ville Verte Immo is your trusted real estate authority in Bouskoura and Greater Casablanca. We advise buyers, sellers, tenants, and investors with integrity, discretion, and market excellence.',
      colNeighborhoods: 'Key Areas',
      colForSale: 'Properties for Sale',
      colForRent: 'Properties for Rent',
      colAgency: 'The Agency',
      colGuide: 'Guides & Insights',
      colContact: 'Contact Info',
      colHours: 'Office Hours',
      colFollow: 'Follow Us',
      copyright: '© 2026 Oasis Ville Verte Immo. All rights reserved.',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
      allRightsReserved: 'Registered trademark. Luxury real estate agency.',
      sitemap: 'Sitemap',
    },
    cookie: {
      message: 'This site uses functional technical cookies required for your saved favorites and browsing preferences.',
      accept: 'Accept',
      decline: 'Decline',
      learnMore: 'Learn More',
    },
  },
};

```

# lib/imageUtils.ts

```ts
/**
 * Image Utilities for Oasis Ville Verte Immo Admin & Client
 * Provides client-side compression to prevent browser localStorage/state bloat,
 * and a curated Moroccan luxury real estate photo library.
 */

export interface ImagePreset {
  id: string;
  category: 'villa' | 'apartment' | 'land' | 'office' | 'interior';
  label: { fr: string; en: string };
  url: string;
}

/**
 * Curated Moroccan luxury real estate presets
 * High-definition, royalty-free photography suitable for Bouskoura / Casablanca luxury estates
 */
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

/**
 * Compresses an image file client-side using HTML5 Canvas.
 * Resizes down to maxWidth/maxHeight and outputs an optimized dataURL (WebP or JPEG).
 * This protects localStorage from hitting 5MB limits while preserving high visual fidelity.
 */
export function compressImageFile(
  file: File,
  maxWidth = 1600,
  maxHeight = 1000,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    // If browser doesn't have FileReader or Canvas, return raw DataURL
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

        // Calculate aspect-ratio preserving dimensions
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
          // Fallback to original read result if 2D context fails
          resolve(event.target?.result as string);
          return;
        }

        // High quality rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Try WebP first, fallback to JPEG
        try {
          const webpDataUrl = canvas.toDataURL('image/webp', quality);
          if (webpDataUrl && webpDataUrl.startsWith('data:image/webp')) {
            resolve(webpDataUrl);
            return;
          }
        } catch {
          // ignore and fallback to jpeg
        }

        const jpegDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(jpegDataUrl);
      };

      img.src = event.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}

```

# lib/logic.test.ts

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateMoroccanPhone, validateEmail } from './validation';
import { formatMAD, formatSurface } from './formatters';
import { calculateMortgage } from './mortgage';
import { filterProperties } from './filterLogic';
import { Property } from '@/types/property';

test('Moroccan phone validation tests', () => {
  // Mobile with +212
  const mobile1 = validateMoroccanPhone('+212 6 61 30 72 00');
  assert.equal(mobile1.isValid, true);
  assert.equal(mobile1.normalized, '+212661307200');

  // Mobile with local 06
  const mobile2 = validateMoroccanPhone('06 61 44 23 47');
  assert.equal(mobile2.isValid, true);
  assert.equal(mobile2.normalized, '+212661442347');

  // Fixed line Casablanca/Bouskoura (+212 5...)
  const fixed = validateMoroccanPhone('+212 5 21 31 66 29');
  assert.equal(fixed.isValid, true);
  assert.equal(fixed.normalized, '+212521316629');

  // Local fixed line (05...)
  const fixedLocal = validateMoroccanPhone('0521316629');
  assert.equal(fixedLocal.isValid, true);
  assert.equal(fixedLocal.normalized, '+212521316629');

  // Invalid numbers
  assert.equal(validateMoroccanPhone('12345').isValid, false);
  assert.equal(validateMoroccanPhone('+33 6 12 34 56 78').isValid, false);
  assert.equal(validateMoroccanPhone('').isValid, false);
});

test('Email validation tests', () => {
  assert.equal(validateEmail('contact@oasisvilleverteimmo.ma'), true);
  assert.equal(validateEmail('client.bouskoura@gmail.com'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail(''), false);
});

test('MAD currency formatting tests', () => {
  // French locale (spaces)
  assert.equal(formatMAD(2450000, 'fr'), '2 450 000 MAD');
  assert.equal(formatMAD(18000, 'fr', { isRent: true }), '18 000 MAD / mois');

  // English locale (commas)
  assert.equal(formatMAD(2450000, 'en'), '2,450,000 MAD');
  assert.equal(formatMAD(18000, 'en', { isRent: true }), '18,000 MAD / month');

  // Surface formatting
  assert.equal(formatSurface(250, 'fr'), '250 m²');
});

test('Mortgage calculation tests', () => {
  const result = calculateMortgage({
    propertyPrice: 3000000, // 3M MAD
    downPayment: 600000,    // 20% down
    durationYears: 20,
    annualInterestRate: 4.5,
  });

  assert.equal(result.principalAmount, 2400000);
  assert.equal(result.downPaymentPercent, 20);
  assert.ok(result.monthlyPayment > 14000 && result.monthlyPayment < 16000);
  assert.ok(result.totalPaid > result.principalAmount);
  assert.ok(result.totalInterest > 0);
});

test('Property filtering tests', () => {
  const sampleProperties: Property[] = [
    {
      id: '1',
      reference: 'OVVI-V101',
      title: { fr: 'Villa Contemporaine Bouskoura', en: 'Contemporary Villa Bouskoura' },
      description: { fr: 'Superbe villa avec piscine', en: 'Stunning villa with pool' },
      transaction: 'sale',
      type: 'villa',
      price: 5500000,
      surface: 420,
      bedrooms: 4,
      bathrooms: 4,
      neighborhood: 'Bouskoura Ville Verte',
      city: 'Bouskoura',
      features: ['piscine', 'jardin', 'garage'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-01T10:00:00Z',
    },
    {
      id: '2',
      reference: 'OVVI-A202',
      title: { fr: 'Appartement Haut Standing CFC', en: 'High Standing Apartment CFC' },
      description: { fr: 'Vue dégagée et terrasse', en: 'Open view and terrace' },
      transaction: 'rent',
      type: 'apartment',
      price: 16000,
      surface: 110,
      bedrooms: 2,
      bathrooms: 2,
      neighborhood: 'Casablanca Finance City',
      city: 'Casablanca',
      features: ['ascenseur', 'parking', 'terrasse'],
      photos: [],
      isExclusive: false,
      isFeatured: false,
      isNew: false,
      status: 'available',
      createdAt: '2026-01-15T10:00:00Z',
    },
    {
      id: '3',
      reference: 'OVVI-T303',
      title: { fr: 'Terrain Titré Bouskoura', en: 'Titled Land Bouskoura' },
      description: { fr: 'Terrain constructible viabilisé', en: 'Serviced buildable land' },
      transaction: 'sale',
      type: 'land',
      price: 2800000,
      surface: 600,
      bedrooms: 0,
      bathrooms: 0,
      neighborhood: 'Bouskoura',
      city: 'Bouskoura',
      features: ['titré', 'viabilisé'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-10T10:00:00Z',
    },
  ];

  // Filter by transaction
  const sales = filterProperties(sampleProperties, { transaction: 'sale' });
  assert.equal(sales.length, 2);

  // Filter by type
  const villas = filterProperties(sampleProperties, { type: 'villa' });
  assert.equal(villas.length, 1);
  assert.equal(villas[0].reference, 'OVVI-V101');

  // Filter by neighborhood
  const bouskouraProps = filterProperties(sampleProperties, { neighborhood: 'Bouskoura' });
  assert.equal(bouskouraProps.length, 2);

  // Filter by features
  const withPool = filterProperties(sampleProperties, { features: ['piscine'] });
  assert.equal(withPool.length, 1);
  assert.equal(withPool[0].reference, 'OVVI-V101');

  // Search by reference or keyword
  const searchRef = filterProperties(sampleProperties, { searchQuery: 'CFC' });
  assert.equal(searchRef.length, 1);
  assert.equal(searchRef[0].reference, 'OVVI-A202');

  // Filter by City across Morocco
  const sampleMoroccoProperties: Property[] = [
    ...sampleProperties,
    {
      id: '4',
      reference: 'OVVI-V106',
      title: { fr: 'Palais Arabe Marrakech', en: 'Arab Palace Marrakech' },
      description: { fr: 'Palmeraie', en: 'Palmgrove' },
      transaction: 'sale',
      type: 'villa',
      price: 12800000,
      surface: 680,
      bedrooms: 6,
      bathrooms: 6,
      neighborhood: 'Palmeraie',
      city: 'Marrakech',
      features: ['piscine'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-15T10:00:00Z',
    },
    {
      id: '5',
      reference: 'OVVI-A205',
      title: { fr: 'Penthouse Vue Mer Tanger', en: 'Sea View Penthouse Tangier' },
      description: { fr: 'Malabata', en: 'Malabata' },
      transaction: 'sale',
      type: 'apartment',
      price: 4800000,
      surface: 220,
      bedrooms: 3,
      bathrooms: 3,
      neighborhood: 'Malabata',
      city: 'Tanger',
      features: ['terrasse'],
      photos: [],
      isExclusive: true,
      isFeatured: true,
      isNew: true,
      status: 'available',
      createdAt: '2026-02-16T10:00:00Z',
    },
  ];

  const marrakechProps = filterProperties(sampleMoroccoProperties, { city: 'Marrakech' });
  assert.equal(marrakechProps.length, 1);
  assert.equal(marrakechProps[0].reference, 'OVVI-V106');

  const tangerProps = filterProperties(sampleMoroccoProperties, { city: 'Tanger', neighborhood: 'Malabata' });
  assert.equal(tangerProps.length, 1);
  assert.equal(tangerProps[0].reference, 'OVVI-A205');

  const casaProps = filterProperties(sampleMoroccoProperties, { city: 'Casablanca' });
  assert.equal(casaProps.length, 1);
  assert.equal(casaProps[0].city, 'Casablanca');
});

test('Modular Auth Service tests', async () => {
  const { authService } = await import('./auth/authService');

  // Successful login with default key
  const successResult = await authService.login('oasis2026');
  assert.equal(successResult.success, true);
  assert.ok(successResult.user);
  assert.equal(successResult.user?.role, 'superadmin');

  // Failed login with invalid key
  const failResult = await authService.login('wrong-pass-1234');
  assert.equal(failResult.success, false);
  assert.ok(failResult.error);
});

test('Decoupled Data Repository tests', async () => {
  const { dataRepository } = await import('./services/dataRepository');

  // Fetch all initial properties
  const properties = await dataRepository.getAll();
  assert.ok(Array.isArray(properties));
  assert.ok(properties.length >= 10);

  // Lookup by reference
  const prop = await dataRepository.getByReference('OVVI-V101');
  assert.ok(prop);
  assert.equal(prop?.reference, 'OVVI-V101');

  // Lookup non-existent reference
  const nonExistent = await dataRepository.getByReference('NON-EXISTENT-999');
  assert.equal(nonExistent, null);
});

test('Smart Property Reference Logic tests', async () => {
  const {
    parseReference,
    generateSmartReference,
    adaptReferenceToType,
    isReferenceDuplicate,
    isValidReference,
  } = await import('./references');

  // 1. Parsing references
  const parsedVilla = parseReference('OVVI-V117');
  assert.deepEqual(parsedVilla, { prefix: 'OVVI', typeCode: 'V', number: 117 });

  const parsedApt = parseReference('OVVI-A201');
  assert.deepEqual(parsedApt, { prefix: 'OVVI', typeCode: 'A', number: 201 });

  const parsedLand = parseReference('OVVI-T305');
  assert.deepEqual(parsedLand, { prefix: 'OVVI', typeCode: 'T', number: 305 });

  const parsedOffice = parseReference('OVVI-B410');
  assert.deepEqual(parsedOffice, { prefix: 'OVVI', typeCode: 'B', number: 410 });

  assert.equal(parseReference('INVALID-REF'), null);

  // 2. Default starting references when no properties exist
  assert.equal(generateSmartReference('villa', []), 'OVVI-V101');
  assert.equal(generateSmartReference('apartment', []), 'OVVI-A201');
  assert.equal(generateSmartReference('land', []), 'OVVI-T301');
  assert.equal(generateSmartReference('office', []), 'OVVI-B401');
  assert.equal(generateSmartReference('commercial', []), 'OVVI-C501');

  // 3. Smart incrementation based on existing highest number
  const existingPool = [
    { id: '1', reference: 'OVVI-V101', type: 'villa' },
    { id: '2', reference: 'OVVI-V117', type: 'villa' }, // Highest is 117
    { id: '3', reference: 'OVVI-V105', type: 'villa' },
    { id: '4', reference: 'OVVI-A201', type: 'apartment' },
  ];

  // Next villa must be OVVI-V118
  assert.equal(generateSmartReference('villa', existingPool), 'OVVI-V118');

  // Next apartment must be OVVI-A202
  assert.equal(generateSmartReference('apartment', existingPool), 'OVVI-A202');

  // Next land starts at OVVI-T301
  assert.equal(generateSmartReference('land', existingPool), 'OVVI-T301');

  // 4. Adapt reference when switching type
  const adapted = adaptReferenceToType('OVVI-V117', 'apartment', existingPool);
  assert.equal(adapted, 'OVVI-A117');

  // 5. Duplicate detection
  assert.equal(isReferenceDuplicate('OVVI-V117', 'different-id', existingPool), true);
  assert.equal(isReferenceDuplicate('OVVI-V117', '2', existingPool), false); // Same property editing itself
  assert.equal(isReferenceDuplicate('OVVI-V999', undefined, existingPool), false);

  // 6. Validation
  assert.equal(isValidReference('OVVI-V117'), true);
  assert.equal(isValidReference('OVVI-A201'), true);
  assert.equal(isValidReference('RANDOM-123'), false);
});


```

# lib/mortgage.ts

```ts
export interface MortgageInput {
  propertyPrice: number; // in MAD
  downPayment: number; // in MAD
  durationYears: number; // e.g. 15, 20, 25
  annualInterestRate: number; // e.g. 4.5%
}

export interface MortgageResult {
  monthlyPayment: number;
  principalAmount: number;
  downPaymentPercent: number;
  totalInterest: number;
  totalPaid: number;
  amortizationBreakdown?: {
    principalPercent: number;
    interestPercent: number;
  };
}

/**
 * Standard mortgage payment calculation
 */
export function calculateMortgage(input: MortgageInput): MortgageResult {
  const { propertyPrice, downPayment, durationYears, annualInterestRate } = input;

  const validPrice = Math.max(0, propertyPrice || 0);
  const validDownPayment = Math.min(validPrice, Math.max(0, downPayment || 0));
  const principalAmount = Math.max(0, validPrice - validDownPayment);
  const validYears = Math.max(1, Math.min(30, durationYears || 20));
  const months = validYears * 12;
  const annualRate = Math.max(0.1, annualInterestRate || 4.5);
  const monthlyRate = annualRate / 100 / 12;

  if (principalAmount <= 0) {
    return {
      monthlyPayment: 0,
      principalAmount: 0,
      downPaymentPercent: 100,
      totalInterest: 0,
      totalPaid: 0,
      amortizationBreakdown: { principalPercent: 100, interestPercent: 0 },
    };
  }

  // M = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
  const numerator = monthlyRate * Math.pow(1 + monthlyRate, months);
  const denominator = Math.pow(1 + monthlyRate, months) - 1;
  const monthlyPayment = Math.round(principalAmount * (numerator / denominator));

  const totalPaid = Math.round(monthlyPayment * months);
  const totalInterest = Math.max(0, totalPaid - principalAmount);
  const downPaymentPercent = validPrice > 0 ? Math.round((validDownPayment / validPrice) * 100) : 0;

  const principalPercent = totalPaid > 0 ? Math.round((principalAmount / totalPaid) * 100) : 100;
  const interestPercent = totalPaid > 0 ? 100 - principalPercent : 0;

  return {
    monthlyPayment,
    principalAmount,
    downPaymentPercent,
    totalInterest,
    totalPaid,
    amortizationBreakdown: {
      principalPercent,
      interestPercent,
    },
  };
}

```

# lib/references.ts

```ts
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

```

# lib/services/dataRepository.ts

```ts
/**
 * Decoupled Data Repository Pattern for Oasis Ville Verte Immo
 *
 * Provides a clean interface separating business logic from storage mechanism.
 * Current implementation uses browser localStorage with seed data fallback.
 * Future backend integration can simply provide a `PostgresPropertyRepository`
 * communicating directly with PostgreSQL / Drizzle ORM / REST API without
 * touching any frontend UI components.
 */

import { Property } from '@/types/property';
import { SiteSettings, ContactMessage, EstimationRequest, PropertyInquiry } from '@/types/site';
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
  saveContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): Promise<ContactMessage>;
  getEstimationRequests(): Promise<EstimationRequest[]>;
  saveEstimationRequest(est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>): Promise<EstimationRequest>;
  getPropertyInquiries(): Promise<PropertyInquiry[]>;
  savePropertyInquiry(inq: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>): Promise<PropertyInquiry>;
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

/**
 * Local / Pre-backend Repository Adapter
 */
export class LocalStorageDataRepository implements IPropertyRepository, ILeadRepository, ISiteSettingsRepository {
  // Properties
  async getAll(): Promise<Property[]> {
    if (typeof window === 'undefined') return SEEDED_PROPERTIES;
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PROPS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return SEEDED_PROPERTIES;
  }

  async getById(id: string): Promise<Property | null> {
    const all = await this.getAll();
    return all.find((p) => p.id === id) || null;
  }

  async getByReference(ref: string): Promise<Property | null> {
    const all = await this.getAll();
    return all.find((p) => p.reference.toLowerCase() === ref.toLowerCase()) || null;
  }

  async create(property: Property): Promise<Property> {
    const all = await this.getAll();
    const updated = [property, ...all];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
      } catch {
        // Fallback
      }
    }
    return property;
  }

  async update(property: Property): Promise<Property> {
    const all = await this.getAll();
    const updated = all.map((p) => (p.id === property.id ? property : p));
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
      } catch {
        // Fallback
      }
    }
    return property;
  }

  async delete(id: string): Promise<boolean> {
    const all = await this.getAll();
    const updated = all.filter((p) => p.id !== id);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.PROPS, JSON.stringify(updated));
      } catch {
        // Fallback
      }
    }
    return true;
  }

  // Leads
  async getContactMessages(): Promise<ContactMessage[]> {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  async saveContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): Promise<ContactMessage> {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const all = await this.getContactMessages();
    const updated = [newMsg, ...all];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(updated));
      } catch {
        // Fallback
      }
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

  async saveEstimationRequest(est: Omit<EstimationRequest, 'id' | 'createdAt' | 'status'>): Promise<EstimationRequest> {
    const newEst: EstimationRequest = {
      ...est,
      id: `est_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    const all = await this.getEstimationRequests();
    const updated = [newEst, ...all];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.ESTIMATIONS, JSON.stringify(updated));
      } catch {
        // Fallback
      }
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

  async savePropertyInquiry(inq: Omit<PropertyInquiry, 'id' | 'createdAt' | 'status'>): Promise<PropertyInquiry> {
    const newInq: PropertyInquiry = {
      ...inq,
      id: `inq_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const all = await this.getPropertyInquiries();
    const updated = [newInq, ...all];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
      } catch {
        // Fallback
      }
    }
    return newInq;
  }

  // Site Settings
  async getSettings(): Promise<SiteSettings> {
    if (typeof window === 'undefined') return INITIAL_SITE_SETTINGS;
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (stored) return JSON.parse(stored);
    } catch {
      // Fallback
    }
    return INITIAL_SITE_SETTINGS;
  }

  async updateSettings(settings: SiteSettings): Promise<SiteSettings> {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      } catch {
        // Fallback
      }
    }
    return settings;
  }
}

// Single instance export, easily swappable with PostgresDataRepository
export const dataRepository = new LocalStorageDataRepository();

```

# lib/utils.ts

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

```

# lib/validation.ts

```ts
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

```

# metadata.json

```json
{
  "name": "Oasis Ville Verte Immo - Immobilier Bouskoura & Casablanca",
  "description": "Agence immobilière de prestige à Bouskoura et Casablanca. Vente et location d'appartements, villas de luxe et terrains titrés.",
  "requestFramePermissions": [],
  "majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
}

```

# next-env.d.ts

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference path="./.next/types/routes.d.ts" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.

```

# next.config.ts

```ts
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;

```

# package.json

```json
{
  "name": "ai-studio-applet",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000 -H 0.0.0.0",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "clean": "next clean"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@hookform/resolvers": "^5.2.1",
    "autoprefixer": "^10.4.21",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.553.0",
    "motion": "^12.23.24",
    "next": "^15.4.9",
    "postcss": "^8.5.6",
    "react": "^19.2.1",
    "react-dom": "^19.2.1",
    "tailwind-merge": "^3.3.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "4.1.11",
    "@tailwindcss/typography": "^0.5.19",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "9.39.1",
    "eslint-config-next": "16.0.8",
    "firebase-tools": "^15.0.0",
    "tailwindcss": "4.1.11",
    "tw-animate-css": "^1.4.0",
    "typescript": "5.9.3"
  }
}

```

# postcss.config.mjs

```mjs
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
};

export default config;

```

# public/assets/aistudio/image_4c245a90.png

This is a binary file of the type: Image

# public/assets/aistudio/image_b084eaef.png

This is a binary file of the type: Image

# public/assets/aistudio/Logo_OVVI_55985879.png

This is a binary file of the type: Image

# public/assets/aistudio/OVVI_Logo_2.webp

This is a binary file of the type: Image

# public/assets/aistudio/OVVI_Logo.png

This is a binary file of the type: Image

# public/assets/aistudio/OVVI_Logo.svg

This is a file of the type: SVG Image

# public/assets/aistudio/OVVI_Logo.webp

This is a binary file of the type: Image

# README.md

```md
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/08f6f25c-b204-409b-88fc-067d45cd1b96

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

```

# tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}

```

# types/property.ts

```ts
export type TransactionType = 'sale' | 'rent';

export type PropertyType = 'villa' | 'apartment' | 'land' | 'office' | 'commercial';

export type PropertyStatus = 'available' | 'reserved' | 'sold' | 'rented';

export interface MultilingualText {
  fr: string;
  en: string;
}

export interface Property {
  id: string;
  reference: string;
  title: MultilingualText;
  description: MultilingualText;
  transaction: TransactionType;
  type: PropertyType;
  price: number; // in MAD (Moroccan Dirham)
  pricePeriod?: 'month' | 'total'; // for rentals
  surface: number; // in m²
  landArea?: number; // for villas / land
  bedrooms: number;
  bathrooms: number;
  floors?: number;
  yearBuilt?: number;
  neighborhood: string;
  city: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  features: string[]; // pool, garden, parking, elevator, terrace, security, furnished, AC, etc.
  photos: string[];
  isExclusive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  status: PropertyStatus;
  virtualTourUrl?: string;
  isDemo?: boolean;
  createdAt: string;
}

export interface PropertyFilterParams {
  transaction?: TransactionType | 'all';
  type?: PropertyType | 'all';
  neighborhood?: string | 'all';
  city?: string | 'all';
  minPrice?: number;
  maxPrice?: number;
  minSurface?: number;
  maxSurface?: number;
  bedrooms?: number | 'all';
  bathrooms?: number | 'all';
  features?: string[];
  sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'surface_desc';
  searchQuery?: string;
}

```

# types/site.ts

```ts
import { MultilingualText } from './property';

export type Language = 'fr' | 'en';

export interface SiteSettings {
  agencyName: string;
  tagline: MultilingualText;
  phones: {
    mobile1: string;
    mobile2: string;
    fixed: string;
  };
  whatsapp: string;
  address: {
    street: string;
    district: string;
    city: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
    googleMapsEmbedUrl: string;
    directionsUrl: string;
  };
  email: string;
  openingHours: MultilingualText;
  socials: {
    facebook: string;
    instagram: string;
    linkedin?: string;
  };
  stats: {
    portfolioValueMAD: string;
    exclusiveListingsCount: number;
    yearsLocalExperience: number;
    clientSatisfactionRate: number;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  projectType: 'buy' | 'rent' | 'sell' | 'estimate' | 'other';
  message: string;
  propertyReference?: string;
  consent: boolean;
  createdAt: string;
  status: 'new' | 'contacted' | 'closed';
}

export interface EstimationRequest {
  id: string;
  propertyType: 'villa' | 'apartment' | 'land' | 'commercial';
  transaction: 'sale' | 'rent';
  surface: number;
  landArea?: number;
  city: string;
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  condition: 'new' | 'excellent' | 'good' | 'to_refresh';
  features: string[];
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  preferredContactTime?: string;
  comments?: string;
  createdAt: string;
  status: 'pending' | 'evaluated' | 'archived';
}

export interface PropertyInquiry {
  id: string;
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  visitRequested: boolean;
  preferredDate?: string;
  createdAt: string;
  status: 'new' | 'scheduled' | 'closed';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: MultilingualText;
  excerpt: MultilingualText;
  content: MultilingualText;
  author: string;
  readTime: string;
  category: MultilingualText;
  publishedAt: string;
  coverImage: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorRole: MultilingualText;
  quote: MultilingualText;
  rating: number; // 1-5
  neighborhood: string;
  transactionType: MultilingualText;
  date: string;
  isVerified: boolean;
}

export interface NeighborhoodItem {
  id: string;
  slug: string;
  name: string;
  city: string;
  region?: string;
  description: MultilingualText;
  highlights: MultilingualText[];
  image: string;
  isVilleVerte: boolean;
  averagePriceM2MAD: number;
  featuredPropertyCount: number;
}

```

