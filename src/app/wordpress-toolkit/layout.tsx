import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'WordPress Toolkit',
    description: 'Zarządzaj instalacjami WordPress z jednego panelu. SSO, staging, WP-CLI, WP_DEBUG, automatyczne aktualizacje wtyczek i kopie zapasowe do 30 dni.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
