import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Projektowanie środowisk chmurowych',
    description: 'Infrastructure as Code, CI/CD, środowiska dev/staging/produkcja. Projektujemy i wdrażamy środowiska chmurowe na UpCloud i Hetzner z użyciem Terraform i GitHub Actions.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
