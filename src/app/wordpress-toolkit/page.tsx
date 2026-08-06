"use client";

import styles from './page.module.css';
import featuresStyles from '../components/Features.module.css';
import servicesStyles from '../components/Services.module.css';
import { Settings, Users, MonitorSmartphone, Bell, Lock, ShieldCheck, Database, RefreshCw, Key, Code } from 'lucide-react';

export default function WordPressToolkitPage() {
    const smallerFeatures = [
        {
            id: '01',
            title: 'Zarządzanie wtyczkami',
            description: 'Zarządzaj pluginami z poziomu admina. Ustawiaj pojedyncze lub automatyczne aktualizacje, aktywuj, dezaktywuj, usuwaj lub instaluj nowe bez logowania do kokpitu WordPressa.',
            icon: <RefreshCw size={24} />
        },
        {
            id: '02',
            title: 'Zarządzanie użytkownikami',
            description: 'Bez wysiłku dodasz nowych administratorów, ustawisz nowe hasła czy maile. Szybka dezaktywacja kont osób, które już nie powinny mieć dostępu.',
            icon: <Users size={24} />
        },
        {
            id: '03',
            title: 'Powiadomienia Slack',
            description: 'Otrzymuj powiadomienia o ważnych sprawach na wspólnym kanale Slack. Ułatwia to pracę w zespole osób odpowiedzialnych za witryny.',
            icon: <Bell size={24} />
        },
        {
            id: '04',
            title: 'Kopie zapasowe',
            description: 'Kopie są dostępne w panelu gotowe na każdą okazję do 30 dni wstecz. Wybrane pakiety posiadają wykonywanie kopii plików na żądanie.',
            icon: <Database size={24} />
        },
        {
            id: '05',
            title: 'Automatyczny SSL (Let\'s Encrypt)',
            description: 'Automatyczne instalacje i odnawianie darmowych certyfikatów SSL dla każdej witryny skierowanej na nasz hosting.',
            icon: <Lock size={24} />
        },
        {
            id: '06',
            title: 'Tryb debugowania (WP_DEBUG)',
            description: 'Znajduj i naprawiaj błędy w kodzie bez edycji plików. Rejestruj błędy, ostrzeżenia i informacje diagnostyczne jednym kliknięciem.',
            icon: <Code size={24} />
        }
    ];

    return (
        <main className={styles.main}>
            {/* HERO SECTION */}
            <section className={styles.hero}>
                <span className={styles.heroLabel}>Zarządzaj inteligentnie</span>
                <h1 className={styles.heroTitle}>WordPress wygodnie obsłużony.</h1>
                <p className={styles.heroText}>
                    WordPress Toolkit to zintegrowane środowisko zarządzania instalacjami WordPress z poziomu panelu hostingowego. 
                    Pozwala kontrolować wiele instancji przez jeden interfejs — instalacja, aktualizacje, backup, staging, 
                    zarządzanie pluginami i motywy – bez konieczności logowania się do każdego wp-admin osobno.
                </p>
            </section>

            {/* DLA KOGO */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Dla kogo stworzyliśmy Toolkit?</h2>
                <p className={styles.sectionText}>
                    Narzędzie jest dostępne natywnie w panelu admina na wszystkich pakietach hostingowych Joton Cloud, 
                    bez potrzeby instalacji dodatkowych pluginów.
                </p>
                <div className={styles.targetAudience}>
                    <div className={styles.targetCard}>
                        <MonitorSmartphone className={styles.targetIcon} size={32} />
                        <h3 className={styles.targetTitle}>Agencje interaktywne</h3>
                        <p className={styles.targetDesc}>Zarządzające wieloma stronami klientów (od 5 do ponad 50 instalacji) z jednego miejsca.</p>
                    </div>
                    <div className={styles.targetCard}>
                        <Code className={styles.targetIcon} size={32} />
                        <h3 className={styles.targetTitle}>Developerzy</h3>
                        <p className={styles.targetDesc}>Programiści WordPress pracujący nad wieloma projektami i wymagający zaawansowanych środowisk (staging, debug).</p>
                    </div>
                    <div className={styles.targetCard}>
                        <Settings className={styles.targetIcon} size={32} />
                        <h3 className={styles.targetTitle}>Administratorzy</h3>
                        <p className={styles.targetDesc}>Firmy z wieloma subdomenami i multisite'ami, potrzebujące natychmiastowego dostępu do wszystkich instancji.</p>
                    </div>
                </div>
            </section>

            {/* MAIN FEATURES (BENTO) */}
            <section className={styles.section}>
                <div className={featuresStyles.header}>
                    <h2 className={featuresStyles.title}>Zarządzanie na wyższym poziomie</h2>
                    <p className={featuresStyles.subtitle}>
                        Poznaj funkcje, które odmienią Twój sposób pracy z WordPressem.
                    </p>
                </div>
                
                <div className={featuresStyles.bentoGrid}>
                    {/* SSO Feature (Large Card) */}
                    <div className={`${featuresStyles.card} ${featuresStyles.largeCard}`}>
                        <div className={featuresStyles.largePreview}>
                            <div className={featuresStyles.mockupBrowser} style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center', alignItems: 'center' }}>
                                <Key size={64} color="#0a72ef" style={{ opacity: 0.8 }} />
                                <div style={{ fontSize: '18px', fontWeight: 600, color: '#fff' }}>Jedno kliknięcie, pełen dostęp</div>
                                <div style={{ 
                                    background: '#1a1a1a', 
                                    padding: '12px 24px', 
                                    borderRadius: '8px', 
                                    border: '1px solid #333',
                                    color: '#888',
                                    fontSize: '14px',
                                    fontFamily: 'monospace'
                                }}>
                                    Token wygenerowany • Ważny 60s
                                </div>
                            </div>
                        </div>
                        <div className={featuresStyles.cardContent}>
                            <h3 className={featuresStyles.cardTitle}>WordPress SSO (Szybkie logowanie)</h3>
                            <p className={featuresStyles.cardDesc}>
                                Logowanie do wszystkich stron bez zapamiętywania haseł. Kliknij "Log in", a system wygeneruje jednorazowy token i automatycznie zaloguje Cię do wp-admin jako administrator.
                            </p>
                        </div>
                    </div>

                    {/* Staging Feature (Large Card) */}
                    <div className={`${featuresStyles.card} ${featuresStyles.largeCard}`}>
                        <div className={featuresStyles.largePreview}>
                            <div className={featuresStyles.mockupBrowser} style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center', alignItems: 'center' }}>
                                <ShieldCheck size={64} color="#27c93f" style={{ opacity: 0.8 }} />
                                <div style={{ fontSize: '18px', fontWeight: 600, color: '#fff' }}>Bezpieczne testowanie zmian</div>
                                <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'center' }}>
                                    <div style={{ padding: '8px 16px', background: 'rgba(39, 201, 63, 0.1)', color: '#27c93f', borderRadius: '4px', border: '1px solid rgba(39, 201, 63, 0.2)' }}>Staging</div>
                                    <div style={{ color: '#666', alignSelf: 'center' }}>→</div>
                                    <div style={{ padding: '8px 16px', background: '#111', color: '#fff', borderRadius: '4px', border: '1px solid #333' }}>Produkcja</div>
                                </div>
                            </div>
                        </div>
                        <div className={featuresStyles.cardContent}>
                            <h3 className={featuresStyles.cardTitle}>Staging (Klonowanie)</h3>
                            <p className={featuresStyles.cardDesc}>
                                Twórz strony testowe i pracuj niezależnie od wersji „live”. Przetestuj aktualizacje, a następnie jednym kliknięciem wgraj zaakceptowane zmiany na wersję produkcyjną bez ryzyka błędów.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* OTHER FEATURES (3x2 GRID) */}
            <section className={servicesStyles.section} style={{ paddingTop: '40px' }}>
                <div className={servicesStyles.container}>
                    <div className={servicesStyles.header}>
                        <span className={servicesStyles.label}>Funkcjonalności</span>
                        <h2 className={servicesStyles.title}>Co jeszcze oferuje Toolkit?</h2>
                    </div>

                    <div className={servicesStyles.grid}>
                        {smallerFeatures.map((feature, index) => (
                            <div key={feature.id} className={servicesStyles.card}>
                                <div style={{ marginBottom: '24px', color: '#666' }}>
                                    {feature.icon}
                                </div>
                                <h3 className={servicesStyles.cardTitle}>{feature.title}</h3>
                                <p className={servicesStyles.cardDescription}>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
