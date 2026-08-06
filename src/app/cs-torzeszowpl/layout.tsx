import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Case study: ToRzeszów.pl',
    description: 'Jak Joton wspiera portal ToRzeszów.pl — infrastruktura dla lokalnego medium: hosting WordPress, wydajność i niezawodność.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
