import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Case study: BeveCup',
    description: 'Jak Joton pomogło BeveCup zoptymalizować infrastrukturę e-commerce — migracja, wydajność i narzędzia do zarządzania WordPress.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
