import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Program partnerski',
    description: 'Polecaj hosting Joton i zarabiaj prowizję przy każdym odnowieniu abonamentu. Własne kody rabatowe, wypłata przelewem lub usługi Joton.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
