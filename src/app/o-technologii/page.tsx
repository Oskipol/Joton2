"use client";

import styles from './page.module.css';
import featuresStyles from '../components/Features.module.css';
import { Server, Cpu, HardDrive, Zap, Database, Activity } from 'lucide-react';

const smallFeatures = [
    {
        id: 'nvme',
        title: 'Dyski NVMe RAID-10',
        description: 'Samsung PM9A3 i Intel P5520. Odczyt do 7 000 MB/s, latency poniżej 100 µs, ponad 1 000 000 IOPS. RAID-10 utrzymuje pełną wydajność podczas rebuild — w przeciwieństwie do RAID-5/6.',
        icon: <HardDrive size={32} color="#7CDBFD" />,
        color: '#7CDBFD'
    },
    {
        id: 'amd',
        title: 'AMD EPYC Milan i Genoa',
        description: 'Architektury Zen 3 i Zen 4. Częstotliwość bazowa 2,0–2,45 GHz, boost do 3,7 GHz, do 96 rdzeni fizycznych. Izolowane środowiska PHP-FPM z gwarantowanymi rdzeniami — spike ruchu na jednym koncie nie zjada zasobów sąsiednich.',
        icon: <Cpu size={32} color="#69BAFD" />,
        color: '#69BAFD'
    },
    {
        id: 'litespeed',
        title: 'LiteSpeed Enterprise',
        description: 'Do 5x mniej CPU niż Apache przy tym samym ruchu. Natywna obsługa HTTP/3 i QUIC. LSCache współpracuje bezpośrednio z serwerem — typowe przyspieszenie ładowania WordPress: 10–20x w stosunku do konfiguracji bez cache.',
        icon: <Zap size={32} color="#4F8BFB" />,
        color: '#4F8BFB'
    },
    {
        id: 'redis',
        title: 'Redis Cache',
        description: 'Baza danych in-memory jako obiektowy cache WordPress. Czas odpowiedzi poniżej 1 ms, przepustowość powyżej 100 000 operacji/s. Redukuje czas generowania stron WooCommerce o 40–70% i odciąża MySQL.',
        icon: <Database size={32} color="#7360FB" />,
        color: '#7360FB'
    }
];

const nvmeSpecs = [
    { label: 'Odczyt sekwencyjny', value: '7 000 MB/s', sub: 'Samsung PM9A3 / Intel P5520' },
    { label: 'Zapis sekwencyjny', value: '4 200 MB/s', sub: 'RAID-10' },
    { label: 'Latency', value: '< 100 µs', sub: 'vs 50–200 µs SATA SSD' },
    { label: 'IOPS (4K losowy)', value: '> 1 000 000', sub: 'vs ~100 000 SATA SSD' },
];

export default function TechnologyPage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <span className={styles.heroLabel}>Nasza infrastruktura</span>
                <h1 className={styles.heroTitle}>Co nas przyspiesza.</h1>
                <p className={styles.heroText}>
                    Joton buduje infrastrukturę na konkretnych wyborach sprzętowych i programowych — nie na marketingowych hasłach.
                    AMD EPYC Genoa, dyski NVMe Samsung PM9A3, LiteSpeed Enterprise z HTTP/3 i Redis Cache
                    w centrum danych w Warszawie. Poniżej konkretne parametry i powody tych wyborów.
                </p>
            </section>

            <section className={styles.section} style={{ paddingTop: '20px' }}>
                <div className={featuresStyles.bentoGrid}>
                    <div className={`${featuresStyles.card} ${featuresStyles.largeCard}`} style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className={featuresStyles.largePreview} style={{ flex: 1, minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className={featuresStyles.mockupBrowser} style={{ padding: '60px', display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center', alignItems: 'center', background: 'radial-gradient(circle at center, rgba(115, 96, 251, 0.1) 0%, transparent 70%)' }}>
                                <Server size={80} color="#7360FB" style={{ opacity: 0.9 }} />
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff' }}>Centrum danych w Warszawie</div>
                                    <div style={{ color: '#888', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f', boxShadow: '0 0 10px #27c93f' }}></span>
                                        RTT 1–5 ms dla użytkowników w Polsce · 10 Gbps · BGP
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '24px', marginTop: '16px' }}>
                                    {[
                                        { label: 'RTT PL', value: '1–5 ms' },
                                        { label: 'Łącze', value: '10 Gbps' },
                                        { label: 'Backup', value: '30 dni' }
                                    ].map(s => (
                                        <div key={s.label} style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: '20px', fontWeight: 700, color: '#fff' }}>{s.value}</div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>{s.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className={featuresStyles.cardContent} style={{ flex: 'none' }}>
                            <h3 className={featuresStyles.cardTitle}>Centrum danych w Warszawie</h3>
                            <p className={featuresStyles.cardDesc}>
                                Lokalizacja w Polsce: średnie RTT 1–5 ms dla krajowych użytkowników,
                                vs 20–40 ms dla serwera w Niemczech. Każde 100 ms dodatkowego opóźnienia
                                obniża konwersję e-commerce o ~7% (badania Google).
                                Pełna zgodność z RODO, łącze 10 Gbps, redundancja BGP, DDoS mitigation.
                                Monitoring Prometheus + Grafana + PagerDuty, czas reakcji na awarie poniżej 15 minut.
                            </p>
                        </div>
                    </div>

                    <div className={featuresStyles.smallCardsGrid}>
                        {smallFeatures.map((feature) => (
                            <div key={feature.id} className={featuresStyles.card}>
                                <div className={featuresStyles.smallPreview} style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${feature.color}15 0%, transparent 100%)` }}>
                                    {feature.icon}
                                </div>
                                <div className={featuresStyles.cardContent}>
                                    <h3 className={featuresStyles.cardTitle}>{feature.title}</h3>
                                    <p className={featuresStyles.cardDesc}>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.specsSection}>
                    <div className={styles.specsHeader}>
                        <Activity size={20} color="#7CDBFD" />
                        <h2 className={styles.specsTitle}>Parametry dysków NVMe</h2>
                    </div>
                    <div className={styles.specsGrid}>
                        {nvmeSpecs.map((spec) => (
                            <div key={spec.label} className={styles.specCard}>
                                <div className={styles.specValue}>{spec.value}</div>
                                <div className={styles.specLabel}>{spec.label}</div>
                                <div className={styles.specSub}>{spec.sub}</div>
                            </div>
                        ))}
                    </div>
                    <p className={styles.specsNote}>
                        Dla porównania: dysk SATA SSD osiąga 500–600 MB/s odczytu przy latency 50–200 µs.
                        Klasyczny HDD to 100–150 MB/s przy latency rzędu milisekund.
                        NVMe w RAID-10 eliminuje wąskie gardło dysków przy wysokim współbieżnym dostępie —
                        widoczne szczególnie przy bazach danych MySQL i cache'ach Redis.
                    </p>
                </div>
            </section>
        </main>
    );
}
