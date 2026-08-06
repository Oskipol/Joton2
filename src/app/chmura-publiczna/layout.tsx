import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Chmura publiczna',
    description: 'Cloud VPS na infrastrukturze UpCloud i Hetzner. Płatność za faktyczne zużycie, autoscaling, automatyczny failover 30–120 s. Prywatna chmura dla Twojego projektu.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
