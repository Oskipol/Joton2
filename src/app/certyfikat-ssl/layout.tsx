import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Certyfikat SSL',
    description: 'Darmowy certyfikat SSL Let\'s Encrypt na każdym pakiecie hostingowym Joton. Automatyczna instalacja i odnowienie. Obsługa HTTP/2 i HTTP/3.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
