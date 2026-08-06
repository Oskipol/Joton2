import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Różnice między serwerami VPS a Cloud',
    description: 'Porównanie klasycznego VPS i Cloud VPS: dostępność, skalowanie, koszty, failover. Klasyczny VPS: przestój 4–8 h. Cloud VPS: failover 30–120 s.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
