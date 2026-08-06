import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'O technologii',
    description: 'AMD EPYC Milan i Genoa, NVMe RAID-10 (7000 MB/s), LiteSpeed Enterprise, Redis Cache. Infrastruktura hostingowa Joton — specyfikacja i parametry.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
