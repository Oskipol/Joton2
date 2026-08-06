import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Cennik',
    description: 'Hosting WWW od 50 zł/mies., Cloud VPS od 129 zł/mies. 30 dni bezpłatnych testów i darmowa migracja strony. Sprawdź pełny cennik Joton.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
