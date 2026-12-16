import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.APP_URL || process.env.URL || 'https://oasisvilleverteimmo.ma'
  ),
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
    icon: '/assets/brand/OVVI_Logo.webp',
    apple: '/assets/brand/OVVI_Logo.webp',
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
        url: '/assets/brand/OVVI_Logo.webp',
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
    images: ['/assets/brand/OVVI_Logo.webp'],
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
    logo: 'https://oasisvilleverteimmo.ma/assets/brand/OVVI_Logo.webp',
    image: 'https://oasisvilleverteimmo.ma/assets/brand/OVVI_Logo.webp',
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
      'https://www.facebook.com/people/Oasis-Ville-Verte-Immo/61596283349233/',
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
