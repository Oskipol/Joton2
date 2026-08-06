import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Kontakt',
    description: 'Skontaktuj się z Joton — hosting WordPress, Cloud VPS, domeny i administracja serwerami. Odpowiadamy w ciągu 15 minut w godzinach roboczych.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
