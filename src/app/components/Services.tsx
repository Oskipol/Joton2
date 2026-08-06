import styles from './Services.module.css';
import { Globe, AtSign, Server, Wrench } from 'lucide-react';

const features = [
    {
        title: 'Hosting www',
        description: 'Serwery AMD Epyc, dyski NVMe RAID-10, LiteSpeed z LSCache i HTTP/3. Każde konto w izolowanym kontenerze. SSL, codzienny backup przez 14 dni i WAF bez dopłat.',
        Icon: Globe,
    },
    {
        title: 'Domeny',
        description: 'Rejestracja i transfer domen w tym samym panelu co hosting. Zarządzanie strefą DNS, automatyczne odnowienia, ochrona danych WHOIS.',
        Icon: AtSign,
    },
    {
        title: 'Cloud VPS',
        description: 'Serwery wirtualne na infrastrukturze UpCloud z dyskami MaxIOPS. Failover w 30–120 sekund przy awarii węzła. Klasyczny VPS leży w tej sytuacji 4–8 godzin. Rozliczenie od 0.030 USD/h.',
        Icon: Server,
    },
    {
        title: 'Administracja serwerami',
        description: 'Konfiguracja stosu webowego, wdrożenia CI/CD, hardening, monitoring z alertami i reagowanie na incydenty. Dla firm bez administratora na etacie.',
        Icon: Wrench,
    },
];

export default function Services() {
    return (
        <section id="services" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.leftCol}>
                    <div className={styles.label}>
                        <svg className={styles.labelIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                        Oferta
                    </div>
                    <h2 className={styles.title}>Hosting, domeny, cloud i administracja.</h2>
                    <p className={styles.description}>
                        Cztery usługi, jeden panel klienta. Nie trzeba żonglować między dostawcami — domena, hosting i serwer VPS działają razem z tego samego miejsca.
                        <br /><br />
                        Nie wiesz, co będzie dla Ciebie najlepsze? Napisz do nas — dobierzemy rozwiązanie do projektu, nie odwrotnie.
                    </p>
                </div>

                <div className={styles.rightCol}>
                    {features.map((f) => (
                        <div key={f.title} className={styles.feature}>
                            <div className={styles.featureLabel}>
                                <f.Icon size={18} className={styles.featureIcon} />
                                {f.title}
                            </div>
                            <p className={styles.featureText}>{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
