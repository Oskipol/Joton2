"use client";

import styles from './page.module.css';
import { Server, TrendingUp, ShieldCheck, Coins, Cpu, LifeBuoy } from 'lucide-react';

export default function VPSvsCloudPage() {
    const features = [
        {
            id: 'dostepnosc',
            title: 'Wysoka dostępność',
            description: 'Klasyczny VPS przy awarii urządzenia oznacza niedostępność strony. Cloud VPS uruchamiany w chmurze błyskawicznie migruje maszyny do aktywnego węzła. Twoja firma nie traci klientów przez przestoje.',
            icon: <Server size={32} />,
            color: '#06b6d4',
            bgColor: 'rgba(6, 182, 212, 0.1)'
        },
        {
            id: 'skalowalnosc',
            title: 'Ogromne możliwości skalowania',
            description: 'Cloud VPS pozwala łatwo zwiększyć pamięć i moc obliczeniową w czasie wzmożonego ruchu. Dzięki błyskawicznej kastomizacji zasobów unikasz wolnego wczytywania i dbasz o komfort klientów.',
            icon: <TrendingUp size={32} />,
            color: '#8b5cf6',
            bgColor: 'rgba(139, 92, 246, 0.1)'
        },
        {
            id: 'bezpieczenstwo',
            title: 'Optymalne bezpieczeństwo',
            description: 'Minimalizujemy ryzyko utraty danych i zapewniamy ochronę przed atakami DDoS. Kopie zapasowe tworzymy automatycznie każdego dnia, gwarantując sprawne przywrócenie systemu w dowolnym momencie.',
            icon: <ShieldCheck size={32} />,
            color: '#27c93f',
            bgColor: 'rgba(39, 201, 63, 0.1)'
        },
        {
            id: 'koszty',
            title: 'Koszty pod pełną kontrolą',
            description: 'Płacisz stały abonament miesięczny lub roczny bez ukrytych opłat. W przeciwieństwie do pełnej chmury, gdzie płacisz za dynamiczne zużycie, Cloud VPS ułatwia przewidywalne planowanie budżetu.',
            icon: <Coins size={32} />,
            color: '#f5a623',
            bgColor: 'rgba(245, 166, 35, 0.1)'
        },
        {
            id: 'wydajnosc',
            title: 'Infrastruktura premium',
            description: 'Wykorzystujemy wyłącznie procesory AMD Epyc o wysokim taktowaniu i najszybsze na rynku dyski NVMe. Szybkie łącze 1Gbs zapewni bezkompromisowe pobieranie danych na każdym pakiecie.',
            icon: <Cpu size={32} />,
            color: '#ff5b4f',
            bgColor: 'rgba(255, 91, 79, 0.1)'
        },
        {
            id: 'wsparcie',
            title: 'Gwarantowane wsparcie',
            description: 'Każdy klient zyskuje fachową pomoc. Przeniesiemy Twoje dane do chmury, dobierzemy system i wesprzemy w codziennym utrzymaniu niezawodnej ciągłości operacyjnej Twojego e-commerce.',
            icon: <LifeBuoy size={32} />,
            color: '#69BAFD',
            bgColor: 'rgba(105, 186, 253, 0.1)'
        }
    ];

    return (
        <main className={styles.main}>
            {/* HERO SECTION */}
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <Server size={16} />
                    Ewolucja Hostingu
                </span>
                <h1 className={styles.heroTitle}>Różnice pomiędzy serwerami <span>VPS a Cloud</span></h1>
                <p className={styles.heroText}>
                    Prywatny serwer wirtualny (Cloud VPS) to ewolucja hostingu łącząca 
                    najważniejsze zalety klasycznego rozwiązania VPS z elastycznością i niezawodnością chmury. 
                    Poznaj rozwiązanie idealne dla sklepów i wymagających serwisów internetowych.
                </p>
            </section>

            {/* FEATURES GRID */}
            <section className={styles.section} style={{ paddingTop: '0' }}>
                <div className={styles.grid}>
                    {features.map((feature) => (
                        <div 
                            key={feature.id} 
                            className={styles.card}
                            style={{ 
                                '--card-color': feature.color,
                                '--icon-color': feature.color,
                                '--icon-bg': feature.bgColor
                            } as React.CSSProperties}
                        >
                            <div className={styles.iconWrapper}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardText}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
