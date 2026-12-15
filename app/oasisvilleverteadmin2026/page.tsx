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
