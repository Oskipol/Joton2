import styles from './HostingMoreFeatures.module.css';

export default function HostingMoreFeatures() {
    const features = [
        {
            id: '01',
            title: 'Kopie zapasowe',
            description: 'Kopie zapasowe dostępne do 30 dni wstecz. W wybranych pakietach możliwość utworzenia ręcznej kopii zapasowej przed kluczowymi zmianami.'
        },
        {
            id: '02',
            title: 'Izolowany dostęp SSH',
            description: 'Dzięki naszej filozofii każda witryna uruchomiona jest w osobnym kontenerze, dzięki temu zalogujesz się jedynie do konkretnego projektu.'
        },
        {
            id: '03',
            title: 'Tryb debugowania',
            description: 'Aktywuj jednym kliknięciem zaawansowane opcje debugowania bez potrzeby edycji kodu. WP_DEBUG, WP_DEBUG_LOG oraz WP_DISPLAY dostępne w panelu.'
        },
        {
            id: '04',
            title: 'Zarządzenie użytkownikami',
            description: 'Dodawaj i edytuj dostępy w jednym miejscu, zmieniaj hasła i role bez logowania do WordPressa.'
        },
        {
            id: '05',
            title: 'Szybkie logowanie do wp-admin',
            description: 'Szybki dostęp do wszystkich instalacji WordPressa bez potrzeby ciągłego wpisywania danych logowania. Bezpieczeństwo i wygoda w jednym.'
        },
        {
            id: '06',
            title: 'Plugin manager',
            description: 'Zarządzanie pluginami z poziomu panelu administracyjnego. Aktywuj, dezaktywuj, aktualizuj pluginy z jednego miejsca.'
        }
    ];

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.label}>Narzędzia</span>
                    <h2 className={styles.title}>Więcej przydatnych funkcji</h2>
                </div>

                <div className={styles.grid}>
                    {features.map((feature) => (
                        <div key={feature.id} className={styles.card}>
                            <span className={styles.number}>{feature.id}</span>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
