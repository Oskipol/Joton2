"use client";

import styles from './page.module.css';
import { ShieldCheck, Zap, TrendingUp, Lock, Globe, Tag } from 'lucide-react';

const features = [
    {
        id: 'wydajnosc',
        title: 'HTTP/2 i HTTP/3',
        description: 'Strony z HTTPS mogą korzystać z HTTP/2 (multipleksowanie: wiele zasobów przez jedno połączenie) i HTTP/3 opartego na QUIC. LiteSpeed obsługuje HTTP/3 natywnie. Bez certyfikatu nie ma dostępu do tych protokołów.',
        icon: <Zap size={28} />,
        color: '#69BAFD',
        bgColor: 'rgba(105, 186, 253, 0.1)'
    },
    {
        id: 'seo',
        title: 'Google i pozycje SEO',
        description: 'Google ogłosił HTTPS jako czynnik rankingowy w 2014 roku. Od 2018 Chrome oznacza strony bez certyfikatu etykietą "Niezabezpieczone" — co bezpośrednio wpływa na współczynnik odrzuceń. Strony bez certyfikatu mają trudniejszy start w wynikach organicznych.',
        icon: <TrendingUp size={28} />,
        color: '#7360FB',
        bgColor: 'rgba(115, 96, 251, 0.1)'
    },
    {
        id: 'rodo',
        title: 'RODO i ochrona danych',
        description: 'RODO wymaga stosowania środków technicznych chroniących dane osobowe. Przesyłanie danych przez nieszyfrowane HTTP — formularze, dane logowania, zamówienia — to naruszenie zasad minimalizacji ryzyka. TLS to jeden z podstawowych wymogów zgodności.',
        icon: <Lock size={28} />,
        color: '#ff5b4f',
        bgColor: 'rgba(255, 91, 79, 0.1)'
    },
    {
        id: 'hsts',
        title: 'HSTS i ochrona sesji',
        description: 'HSTS (HTTP Strict Transport Security) nakazuje przeglądarce zawsze łączyć się przez HTTPS, nawet jeśli użytkownik wpisał http://. Chroni przed atakami downgrade i przechwytywaniem sesji. Konfiguracja: Strict-Transport-Security: max-age=31536000; includeSubDomains.',
        icon: <ShieldCheck size={28} />,
        color: '#27c93f',
        bgColor: 'rgba(39, 201, 63, 0.1)'
    }
];

const certTypes = [
    {
        id: 'dv',
        name: 'DV',
        full: 'Domain Validated',
        time: 'Kilka minut',
        cost: 'Bezpłatny (Let\'s Encrypt)',
        desc: 'Potwierdza kontrolę nad domeną. Weryfikacja automatyczna przez DNS lub plik na serwerze. Wystarczy dla zdecydowanej większości stron.',
        color: '#27c93f'
    },
    {
        id: 'ov',
        name: 'OV',
        full: 'Organization Validated',
        time: '1–3 dni robocze',
        cost: '50–300 USD/rok',
        desc: 'CA weryfikuje dane firmy: nazwę, kraj, adres. W certyfikacie widoczna jest nazwa organizacji. Weryfikacja ręczna.',
        color: '#69BAFD'
    },
    {
        id: 'ev',
        name: 'EV',
        full: 'Extended Validation',
        time: 'Kilka dni',
        cost: '100–500 USD/rok',
        desc: 'Najwyższy poziom weryfikacji tożsamości prawnej organizacji. Od 2019 przeglądarki ukrywają zieloną nazwę firmy — EV traci praktyczne uzasadnienie dla większości stron.',
        color: '#f5a623'
    },
    {
        id: 'wildcard',
        name: 'Wildcard',
        full: '*.domena.pl',
        time: 'Automatyczna',
        cost: 'Bezpłatny (Let\'s Encrypt DNS)',
        desc: 'Obejmuje domenę główną i wszystkie subdomeny (sklep.domena.pl, blog.domena.pl, api.domena.pl). Let\'s Encrypt oferuje Wildcard przez weryfikację DNS.',
        color: '#7360FB'
    }
];

export default function CertyfikatSSLPage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <ShieldCheck size={16} />
                    Bezpieczeństwo
                </span>
                <h1 className={styles.heroTitle}>Certyfikat SSL – <span>fundament</span> każdej strony</h1>
                <p className={styles.heroText}>
                    Certyfikat SSL (właściwie TLS) to plik cyfrowy potwierdzający tożsamość serwera i umożliwiający szyfrowane połączenie.
                    Kłódka w pasku adresu to nie tylko bezpieczeństwo — to też warunek wstępny dla HTTP/3,
                    czynnik rankingowy Google i wymóg RODO przy przetwarzaniu danych osobowych.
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
                        <Tag size={14} />
                        Rodzaje certyfikatów
                    </span>
                    <h2 className={styles.sectionTitle}>DV, OV, EV i Wildcard</h2>
                    <p className={styles.sectionDesc}>
                        Certyfikaty różnią się poziomem weryfikacji tożsamości. Dla większości stron
                        certyfikat DV od Let's Encrypt jest w pełni wystarczający.
                    </p>
                </div>
                <div className={styles.certGrid}>
                    {certTypes.map((cert) => (
                        <div key={cert.id} className={styles.certCard} style={{ '--cert-color': cert.color } as React.CSSProperties}>
                            <div className={styles.certBadge} style={{ color: cert.color, background: `${cert.color}15`, border: `1px solid ${cert.color}30` }}>
                                {cert.name}
                            </div>
                            <div className={styles.certFull}>{cert.full}</div>
                            <p className={styles.certDesc}>{cert.desc}</p>
                            <div className={styles.certMeta}>
                                <div className={styles.certMetaItem}>
                                    <span className={styles.certMetaLabel}>Czas wydania</span>
                                    <span className={styles.certMetaValue}>{cert.time}</span>
                                </div>
                                <div className={styles.certMetaItem}>
                                    <span className={styles.certMetaLabel}>Koszt</span>
                                    <span className={styles.certMetaValue}>{cert.cost}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.infoBox}>
                    <div className={styles.infoBoxIcon}>
                        <Globe size={32} color="#27c93f" />
                    </div>
                    <div>
                        <h3 className={styles.infoBoxTitle}>Let's Encrypt — bezpłatny certyfikat jest pełnowartościowy</h3>
                        <p className={styles.infoBoxText}>
                            Let's Encrypt to urząd certyfikacji prowadzony przez nonprofit Internet Security Research Group,
                            wspierany przez Mozilla, Google i Cisco. Wystawia certyfikaty DV bezpłatnie, automatycznie,
                            z 90-dniowym cyklem odnowień. Certyfikat Let's Encrypt jest tak samo bezpieczny jak
                            komercyjny certyfikat DV za kilkaset złotych rocznie — szyfrowanie jest identyczne.
                            Na hostingu Joton instalacja i odnawianie odbywa się automatycznie, bez żadnej interwencji z Twojej strony.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
