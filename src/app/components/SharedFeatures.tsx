import styles from './SharedFeatures.module.css';

export default function SharedFeatures() {
    const features = [
        {
            title: 'Domyślne bezpieczeństwo',
            description: 'Zabezpieczenie logowania do kokpitu WordPress, pełna izolacja stron w kontenerach czy zabezpieczenia brute force.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
            )
        },
        {
            title: 'Plugin manager',
            description: 'Zarządzanie pluginami z poziomu panelu administracyjnego. Aktywuj, deaktwuj, aktualizuj pluginy z jednego miejsca.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
            )
        },
        {
            title: 'Tryb debugowania',
            description: 'Aktywuj jednym kliknięciem zaawansowane opcje debugowania bez potrzeby edycji kodu. WP_DEBUG, WP_DEBUG_LOG oraz WP_DISPLAY dostępne w panelu.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <polyline points="4 17 10 11 4 5"></polyline>
                    <line x1="12" y1="19" x2="20" y2="19"></line>
                </svg>
            )
        },
        {
            title: 'Szybki jak błyskawica',
            description: 'Przyśpiesz swojego WordPress\'a dzięki oprogramowaniu LiteSpeed z LSCache i HTTP/3. Dzięki Redis będziesz o krok szybszy od innych.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
            )
        },
        {
            title: 'Zarządzenie użytkownikami',
            description: 'Dodawaj i edytuj dostępy w jednym miejscu, zmieniaj hasła i role bez logowania do WordPressa.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        },
        {
            title: 'WordPress SSO',
            description: 'Szybki dostęp do wszystkich instalacji WordPressa bez potrzeby ciągłego wpisywania danych logowania. Bezpieczeństwo i wygoda w jednym.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
                </svg>
            )
        },
        {
            title: 'Automatyczne aktualizacje',
            description: 'Skonfiguruj automatyczne aktualizacje według swoich upodobań. Drobne poprawki czy też aktualizacje do najnowszych wersji, ustawione tak jak chcesz.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <polyline points="23 4 23 10 17 10"></polyline>
                    <polyline points="1 20 1 14 7 14"></polyline>
                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                </svg>
            )
        },
        {
            title: 'Let\'s Encrypt',
            description: 'Automatyczne certyfikaty SSL na wciągnięcie ręki w panelu administracyjnym. Z automatycznym przekierowaniem HTTPS nie musisz się o nic martwić.',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
            )
        }
    ];

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h3 className={styles.sectionTitle}>Opcje i narzędzia ułatwiające zarządzanie</h3>
                
                <div className={styles.gridContainer}>
                    <div className={styles.grid}>
                        {features.map((feature, index) => (
                            <div key={index} className={styles.cell}>
                                <div className={styles.iconWrapper}>
                                    {feature.icon}
                                </div>
                                <h4 className={styles.title}>{feature.title}</h4>
                                <p className={styles.description}>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
