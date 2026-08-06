import styles from './SecuritySection.module.css';

export default function SecuritySection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* LEFT COLUMN */}
                <div className={styles.leftCol}>
                    <div className={styles.label}>
                        <svg className={styles.labelIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                        Najlepszy hosting Wordpress to bezpieczny hosting
                    </div>
                    <p className={styles.description}>
                        <strong>Secure by design</strong> to filozofia, która przyświecała nam podczas tworzenia tej innowacyjnej usługi. Każda strona WWW uruchomiona jest we własnym kontenerze, co izoluje witryny przed masową infekcją. Każdy twój element usługi trzymany jest w odizolowanym środowisku, dzięki czemu twoje dane są tylko twoje.
                        <br /><br />
                        Infrastruktura typu cloud to nie tylko mityczne serwery od asów IT. Przychylamy trochę nieba, aby stworzyć redundantną infrastrukturę dla usług hostingu WordPress, które są równie ważne. Redundancja w modelu N+1 zapewnia zminimalizowanie ryzyka przestoju twoich witryn. Jest to szczególnie ważne przy sklepach internetowych. Jesteśmy też gotowi na wahania ruchu dzięki możliwości skalowania naszej infrastruktury.
                    </p>
                </div>

                {/* RIGHT COLUMN */}
                <div className={styles.rightCol}>
                    
                    <div className={styles.feature}>
                        <div className={styles.featureLabel}>
                            <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                                <rect x="9" y="9" width="6" height="6"></rect>
                                <line x1="9" y1="1" x2="9" y2="4"></line>
                                <line x1="15" y1="1" x2="15" y2="4"></line>
                                <line x1="9" y1="20" x2="9" y2="23"></line>
                                <line x1="15" y1="20" x2="15" y2="23"></line>
                                <line x1="20" y1="9" x2="23" y2="9"></line>
                                <line x1="20" y1="14" x2="23" y2="14"></line>
                                <line x1="1" y1="9" x2="4" y2="9"></line>
                                <line x1="1" y1="14" x2="4" y2="14"></line>
                            </svg>
                            CPU AMD
                        </div>
                        <p className={styles.featureText}>
                            Wykorzystanie procesorów o wysokim taktowaniu w serwerach pozwala na osiągnięcie wyższej wydajności, lepszej responsywności i efektywności operacyjnej, co jest kluczowe dla zapewnienia sprawnego działania aplikacji internetowych.
                        </p>
                    </div>

                    <div className={styles.feature}>
                        <div className={styles.featureLabel}>
                            <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                            </svg>
                            LiteSpeed
                        </div>
                        <p className={styles.featureText}>
                            Architektura LiteSpeed zapewnia większą wydajność istniejącej infrastruktury, zazwyczaj zmniejszając obciążenie serwera o połowę i poprawiając TTFB nawet trzykrotnie.
                        </p>
                    </div>

                    <div className={styles.feature}>
                        <div className={styles.featureLabel}>
                            <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                                <path d="M2 12h20"></path>
                            </svg>
                            NVME
                        </div>
                        <p className={styles.featureText}>
                            Stosowanie dysków NVMe w naszych serwerach pozwala na znaczną poprawę wydajności systemów, zwiększenie ich niezawodności oraz skraca czas wczytywania stron www.
                        </p>
                    </div>

                    <div className={styles.feature}>
                        <div className={styles.featureLabel}>
                            <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="4" y1="21" x2="4" y2="14"></line>
                                <line x1="4" y1="10" x2="4" y2="3"></line>
                                <line x1="12" y1="21" x2="12" y2="12"></line>
                                <line x1="12" y1="8" x2="12" y2="3"></line>
                                <line x1="20" y1="21" x2="20" y2="16"></line>
                                <line x1="20" y1="12" x2="20" y2="3"></line>
                                <line x1="1" y1="14" x2="7" y2="14"></line>
                                <line x1="9" y1="8" x2="15" y2="8"></line>
                                <line x1="17" y1="16" x2="23" y2="16"></line>
                            </svg>
                            Redis
                        </div>
                        <p className={styles.featureText}>
                            Szybka baza danych w pamięci (in-memory data structure store), która drastycznie przyspiesza działanie stron WordPress poprzez zaawansowane buforowanie obiektów.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
