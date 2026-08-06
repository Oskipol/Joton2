"use client";

import styles from './page.module.css';
import { Cloud, Coins, Maximize, ShieldCheck, Zap, Server, ArrowRight } from 'lucide-react';

const features = [
    {
        id: 'pay-as-you-go',
        title: 'Płatność za faktyczne zużycie',
        description: 'Wyłączona instancja nie generuje kosztów za moc obliczeniową. UpCloud: 2 vCPU / 4 GB RAM to ok. 22 USD miesięcznie przy ciągłym działaniu. Zatrzymaj ją na weekend — płacisz tylko za dysk. To fundamentalna różnica w stosunku do serwera dedykowanego z miesięcznym abonamentem.',
        icon: <Coins size={28} />,
        color: '#69BAFD',
        bgColor: 'rgba(105, 186, 253, 0.1)'
    },
    {
        id: 'skalowanie',
        title: 'Autoscaling przy skokach ruchu',
        description: 'Sklep e-commerce z ruchem 50 tys. sesji dziennie potrzebuje innej infrastruktury niż podczas kampanii, gdy ruch skacze do 500 tys. sesji w ciągu 4 godzin. Autoscaling uruchamia dodatkowe węzły automatycznie — bez interwencji, bez wcześniejszego zakupu sprzętu.',
        icon: <Maximize size={28} />,
        color: '#7360FB',
        bgColor: 'rgba(115, 96, 251, 0.1)'
    },
    {
        id: 'dostepnosc',
        title: 'Wysoka dostępność i failover',
        description: 'Awaria dysku na klasycznym VPS: przestój 4–8 godzin do czasu wymiany sprzętu. Na UpCloud Cloud Server automatyczny failover zajmuje 30–120 sekund. Hypervisor przenosi instancję na sprawny sprzęt bez Twojej interwencji.',
        icon: <Zap size={28} />,
        color: '#27c93f',
        bgColor: 'rgba(39, 201, 63, 0.1)'
    },
    {
        id: 'bezpieczenstwo',
        title: 'Izolacja i bezpieczeństwo sieci',
        description: 'Każda instancja działa w oddzielonej przestrzeni wirtualnej. Izolacja sieci przez VLAN i SDN zapobiega nieautoryzowanemu dostępowi między klientami. Szyfrowanie dysków w spoczynku, firewalle na poziomie infrastruktury, logi dostępu i monitoring.',
        icon: <ShieldCheck size={28} />,
        color: '#ff5b4f',
        bgColor: 'rgba(255, 91, 79, 0.1)'
    }
];

const compareRows = [
    { label: 'Czas failoveru przy awarii', vps: '4–8 godzin', cloud: '30–120 sekund' },
    { label: 'Zasoby przy skoku ruchu', vps: 'Stałe — może nie wystarczyć', cloud: 'Autoscaling w minutach' },
    { label: 'Płatność', vps: 'Stały miesięczny abonament', cloud: 'Za faktyczne zużycie (godz./min.)' },
    { label: 'Konfiguracja infrastruktury', vps: 'Ręcznie przez SSH lub panel', cloud: 'Terraform jako kod, wersjonowany w git' },
    { label: 'SLA sieci', vps: '99,9%', cloud: '99,999% (UpCloud)' },
];

export default function ChmuraPublicznaPage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <Cloud size={16} />
                    Infrastruktura
                </span>
                <h1 className={styles.heroTitle}>Chmura publiczna – <span>zasoby na żądanie</span></h1>
                <p className={styles.heroText}>
                    Chmura publiczna to model, w którym infrastruktura fizyczna należy do dostawcy,
                    a Ty płacisz za faktyczne zużycie. Nie kupujesz sprzętu — wynajmujesz moc obliczeniową
                    na żądanie. Joton buduje środowiska chmurowe na UpCloud i Hetzner,
                    z centrum danych w Warszawie, Frankfurcie i Helsinkach.
                </p>
            </section>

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

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionLabel}>
                        <Server size={14} />
                        Porównanie
                    </span>
                    <h2 className={styles.sectionTitle}>Chmura vs klasyczny VPS</h2>
                    <p className={styles.sectionDesc}>
                        Chmura publiczna nie jest lepsza w każdym scenariuszu.
                        Przy stałym, przewidywalnym obciążeniu (ok. 70–80% stałego wykorzystania zasobów)
                        dedykowany serwer bywa tańszy.
                    </p>
                </div>
                <div className={styles.compareTable}>
                    <div className={styles.compareHeader}>
                        <div className={styles.compareLabel}>Kryterium</div>
                        <div className={styles.compareCol}>Klasyczny VPS</div>
                        <div className={styles.compareCol + ' ' + styles.compareColHighlight}>
                            <Cloud size={14} />
                            Chmura publiczna
                        </div>
                    </div>
                    {compareRows.map((row, i) => (
                        <div key={i} className={styles.compareRow}>
                            <div className={styles.compareLabel}>{row.label}</div>
                            <div className={styles.compareCol}>{row.vps}</div>
                            <div className={styles.compareCol + ' ' + styles.compareColHighlight}>{row.cloud}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.twoCol}>
                    <div className={styles.twoColCard}>
                        <h3 className={styles.twoColTitle}>Kiedy chmura ma sens</h3>
                        <ul className={styles.checkList}>
                            <li><ArrowRight size={14} /> Ruch zmienny sezonowo lub trudny do przewidzenia</li>
                            <li><ArrowRight size={14} /> Projekty wymagające uptime 99,9%+</li>
                            <li><ArrowRight size={14} /> Startupy i projekty we wczesnej fazie (minimalizacja CAPEX)</li>
                            <li><ArrowRight size={14} /> Środowiska dev i testowe, które można włączać i wyłączać</li>
                            <li><ArrowRight size={14} /> Sprzedaż wielokanałowa z nieregularnymi pikami (Black Friday)</li>
                        </ul>
                    </div>
                    <div className={styles.twoColCard}>
                        <h3 className={styles.twoColTitle}>Kiedy VPS jest lepszy</h3>
                        <ul className={styles.checkList}>
                            <li><ArrowRight size={14} /> Stałe, przewidywalne obciążenie przez cały miesiąc</li>
                            <li><ArrowRight size={14} /> Wykorzystanie zasobów powyżej 70–80% przez cały czas</li>
                            <li><ArrowRight size={14} /> Proste projekty bez wymagań dotyczących wysokiej dostępności</li>
                            <li><ArrowRight size={14} /> Jedna osoba zarządzająca infrastrukturą</li>
                        </ul>
                    </div>
                </div>
            </section>
        </main>
    );
}
