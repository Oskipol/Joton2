import Image from 'next/image';
import styles from './Features.module.css';

const smallFeatures = [
    {
        id: 'sso',
        title: 'WordPress SSO',
        description: 'Logowanie do każdej instalacji jednym kliknięciem z panelu. Bez wpisywania hasła za każdym razem.',
        preview: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', padding: '0 8px' }}>
                {['twojadomena.pl', 'sklep.example.com', 'blog.client.pl'].map((d) => (
                    <div key={d} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#1a1a1a', borderRadius: '6px', padding: '8px 12px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                            <span style={{ background: '#21759b', color: '#fff', borderRadius: '3px', padding: '1px 5px', fontSize: '10px', fontWeight: 700 }}>W</span>
                            {d}
                        </span>
                        <span style={{ fontSize: '10px', color: '#0a72ef', fontWeight: 600 }}>Zaloguj →</span>
                    </div>
                ))}
            </div>
        ),
    },
    {
        id: 'debug',
        title: 'WP_DEBUG',
        description: 'Włącz tryb debugowania jednym przełącznikiem — bez edycji wp-config.php. Logi błędów widoczne w panelu.',
        preview: (
            <div style={{ width: '100%', padding: '0 8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[{ k: 'WP_DEBUG', on: true }, { k: 'WP_DEBUG_LOG', on: true }, { k: 'WP_DEBUG_DISPLAY', on: false }].map(({ k, on }) => (
                    <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#1a1a1a', borderRadius: '6px', padding: '8px 12px' }}>
                        <code style={{ fontSize: '11px', color: '#8b5cf6', fontFamily: 'monospace' }}>{k}</code>
                        <div style={{ width: 28, height: 16, borderRadius: 9999, background: on ? '#fff' : '#333', position: 'relative', flexShrink: 0 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: on ? '#000' : '#666', position: 'absolute', top: 2, left: on ? 14 : 2, transition: 'left 0.2s ease' }} />
                        </div>
                    </div>
                ))}
            </div>
        ),
    },
    {
        id: 'preview',
        title: 'Live preview',
        description: 'Podgląd zmian na żywo pod osobnym adresem URL. Sprawdź jak wygląda strona zanim trafi do użytkowników.',
        preview: (
            <div style={{ width: '100%', padding: '0 8px' }}>
                <div style={{ background: '#1a1a1a', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', background: '#222', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f56', display: 'inline-block' }} />
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#27c93f', display: 'inline-block' }} />
                        <span style={{ flex: 1, background: '#111', borderRadius: '3px', padding: '3px 8px', fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'monospace', marginLeft: 6 }}>preview-abc123.joton.io</span>
                        <span style={{ fontSize: '10px', fontWeight: 700, color: '#27c93f', display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 5, height: 5, background: '#27c93f', borderRadius: '50%', display: 'inline-block' }} />live</span>
                    </div>
                    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ height: 10, background: '#333', borderRadius: 4, width: '60%' }} />
                        <div style={{ height: 8, background: '#2a2a2a', borderRadius: 4, width: '85%' }} />
                        <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                            <div style={{ flex: 1, height: 40, background: '#222', borderRadius: 4 }} />
                            <div style={{ flex: 1, height: 40, background: '#222', borderRadius: 4 }} />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'wpcli',
        title: 'WP-CLI',
        description: 'Pełny dostęp do WP-CLI z panelu — bez SSH. Aktualizacje, import/eksport bazy, zarządzanie wtyczkami z terminala.',
        preview: (
            <div style={{ width: '100%', padding: '0 8px' }}>
                <div style={{ background: '#0d0d0d', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)', fontFamily: 'monospace' }}>
                    <div style={{ background: '#1a1a1a', padding: '7px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: '10px', color: 'var(--text-tertiary)' }}>WP-CLI</div>
                    <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <div style={{ fontSize: '11px' }}><span style={{ color: '#0a72ef' }}>$</span> <span style={{ color: 'var(--text-secondary)' }}>wp core update</span></div>
                        <div style={{ fontSize: '11px', color: '#27c93f', paddingLeft: 12 }}>Success: WordPress updated.</div>
                        <div style={{ fontSize: '11px' }}><span style={{ color: '#0a72ef' }}>$</span> <span style={{ color: 'var(--text-secondary)' }}>wp plugin update --all</span></div>
                        <div style={{ fontSize: '11px', color: '#27c93f', paddingLeft: 12 }}>Updated 4 of 4 plugins.</div>
                    </div>
                </div>
            </div>
        ),
    },
];

export default function Features() {
    return (
        <section id="features" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Narzędzia, które przyśpieszają pracę z WordPress.</h2>
                    <p className={styles.subtitle}>
                        Zarządzaj stronami WordPress z panelu Joton — bez logowania do każdej instalacji z osobna, bez edycji plików konfiguracyjnych, bez SSH do podstawowych operacji.
                    </p>
                </div>

                <div className={styles.bentoGrid}>
                    {/* Duża karta — Staging */}
                    <div className={`${styles.card} ${styles.largeCard}`}>
                        <div className={styles.largePreview}>
                            <div className={styles.mockupBrowser}>
                                <div className={styles.browserHeader}>
                                    <div className={styles.dots}>
                                        <span className={styles.dot} style={{ background: '#ff5f56' }} />
                                        <span className={styles.dot} style={{ background: '#ffbd2e' }} />
                                        <span className={styles.dot} style={{ background: '#27c93f' }} />
                                    </div>
                                    <div className={styles.urlBar}>panel.joton.io / staging</div>
                                    <div className={styles.liveBadge}>
                                        <span className={styles.liveDot} />
                                        Staging
                                    </div>
                                </div>
                                <div className={styles.browserContent}>
                                    <Image
                                        src="/img/staging5.webp"
                                        alt="Środowisko staging w panelu Joton"
                                        width={1200}
                                        height={842}
                                        className={styles.browserImage}
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Staging</h3>
                            <p className={styles.cardDesc}>
                                Pełna kopia produkcji z osobną bazą danych. Testuj aktualizacje wtyczek, zmiany w szablonie i nowe funkcje bez ryzyka dla działającej strony. Przed wgraniem możesz wykluczyć wybrane pliki (np. cache, konfiguracje) i automatycznie podmienić adresy URL w bazie — staging.domena.pl zamienia się w domena.pl jednym kliknięciem.
                            </p>
                        </div>
                    </div>

                    {/* Siatka 2x2 */}
                    <div className={styles.smallCardsGrid}>
                        {smallFeatures.map((feature) => (
                            <div key={feature.id} className={styles.card}>
                                <div className={styles.smallPreview}>
                                    {feature.preview}
                                </div>
                                <div className={styles.cardContent}>
                                    <h3 className={styles.cardTitle}>{feature.title}</h3>
                                    <p className={styles.cardDesc}>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
