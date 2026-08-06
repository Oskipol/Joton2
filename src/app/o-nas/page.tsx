"use client";

import styles from './page.module.css';
import { 
    Users, 
    Compass, 
    Server, 
    Code, 
    ShieldCheck, 
    Handshake, 
    Mail, 
    Phone, 
    MapPin, 
    Building, 
    Clock, 
    LifeBuoy
} from 'lucide-react';

export default function ONasPage() {
    return (
        <main className={styles.main}>
            {/* HERO SECTION */}
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <Users size={16} />
                    O nas
                </span>
                <h1 className={styles.heroTitle}>Kim <span>jesteśmy</span></h1>
                <p className={styles.heroText}>
                    Joton Cloud to platforma hostingowa działająca od 2019 roku, specjalizująca się w infrastrukturze dla projektów wymagających realnej dostępności i powtarzalnej wydajności. Dostarczamy hosting WWW, VPS i infrastrukturę jako usługę (IaaS) dla firm technologicznych, agencji digital i projektów SaaS.
                </p>
            </section>

            <section className={styles.section}>
                <div className={styles.contentWrapper}>
                    
                    <div className={styles.textBlock}>
                        <p>
                            Nie jesteśmy korporacją. Jesteśmy częścią DevView Sp. z o.o., software house'u z Rzeszowa, który na co dzień tworzy aplikacje webowe, mobilne i systemy backendowe. Infrastruktura hostingowa Joton Cloud powstała z potrzeby posiadania środowiska, które nie przeszkadza przy deploymencie: z sensownym API, możliwością automatyzacji i bez zgadywania, dlaczego coś przestało działać.
                        </p>
                        <p>
                            Znamy problemy developerów, bo sami je rozwiązujemy. I to właśnie sprawia, że nasze usługi wyglądają inaczej niż oferty firm, które hosting traktują wyłącznie jako produkt pudełkowy.
                        </p>
                    </div>

                    <div className={styles.textBlock}>
                        <h2><Compass size={28} /> Co nami kieruje</h2>
                        <p>
                            Dobra infrastruktura nie musi być droga. Zbyt wiele firm hostingowych stosuje ten sam schemat: niska cena wejściowa, ukryte opłaty za SSL, backup jako płatny dodatek, support z czasem reakcji "do 72 godzin". Uważamy, że to uczciwie nie wygląda.
                        </p>
                        <p>
                            Naszym podejściem jest dostarczanie konkretnej jakości za cenę, której nie trzeba ukrywać w regulaminie. Certyfikat SSL, codzienny backup, izolacja kont, monitoring to elementy, które powinny być standardem, nie nagrodą za wybranie droższego planu.
                        </p>
                        <p>
                            Dbamy też o bezpieczeństwo szerzej niż własna infrastruktura. Naszym zdaniem dostawca hostingu ma realny wpływ na to, jak wygląda sieć. Każda strona bez HTTPS, każdy serwer bez aktualizacji bezpieczeństwa, każde konto bez izolacji to potencjalny wektor ataku na innych użytkowników internetu. Dlatego wymuszamy HTTPS, izolujemy konta na poziomie systemowym, skanujemy złośliwe oprogramowanie i regularnie aktualizujemy oprogramowanie serwerowe. Nie dlatego, że musimy, ale dlatego, że uważamy, że tak powinno działać odpowiedzialne hostingowanie.
                        </p>
                    </div>

                    <div className={styles.textBlock}>
                        <h2><Server size={28} /> Infrastruktura techniczna</h2>
                        <p>
                            Nasze serwery działają w centrach danych w Warszawie i Wrocławiu, co zapewnia zgodność z RODO i niskie latencje dla ruchu z Polski i Europy Środkowej. Nie używamy sprzętu klasy konsumenckiej.
                        </p>
                        <p>Sprzęt i stos technologiczny:</p>
                        <ul className={styles.customList}>
                            <li>procesory AMD Epyc w architekturach Milan (Zen 3) i Genoa (Zen 4), częstotliwość bazowa 2,0–2,45 GHz z boostem do 3,7 GHz</li>
                            <li>dyski NVMe w konfiguracji RAID-10 (odczyt 7000 MB/s, latencja poniżej 100 µs)</li>
                            <li>redundantne łącza sieciowe 10 Gbps</li>
                            <li>LiteSpeed Web Server z natywnym cache (5× mniejsze zużycie CPU niż Apache przy tej samej liczbie zapytań)</li>
                            <li>PHP 8.x z OPcache, Redis, MariaDB 10.6+</li>
                            <li>HTTP/3 i QUIC na wszystkich hostingach WWW</li>
                            <li>codzienne kopie zapasowe przechowywane na osobnym serwerze przez 14 dni</li>
                            <li>monitoring 24/7 z alertami i procedurami reakcji na incydenty</li>
                        </ul>
                    </div>

                    <div className={styles.textBlock}>
                        <h2><Code size={28} /> Część DevView</h2>
                        <p>
                            Joton Cloud jest marką hostingową DevView Sp. z o.o. Ta struktura ma konkretny sens: software house, który buduje aplikacje, i platforma hostingowa, która je utrzymuje, dzielą tę samą wiedzę techniczną.
                        </p>
                        <p>
                            Oznacza to, że support Joton Cloud rozumie, czym jest migracja bazy danych, dlaczego PHP 8.2 ma znaczenie dla konkretnej wersji WordPressa i co oznacza "aplikacja nie odpowiada" w kontekście procesu PHP-FPM. To nie jest call center.
                        </p>
                    </div>

                    <div className={styles.textBlock}>
                        <h2><Users size={28} /> Dla kogo</h2>
                        <p>Pracujemy przede wszystkim z:</p>
                        <ul className={styles.customList}>
                            <li>zespołami DevOps i developerami, którzy chcą infrastruktury z sensownym API i bez ręcznej konfiguracji przy każdym wdrożeniu</li>
                            <li>software house'ami szukającymi hostingu dla klientów, który nie będzie źródłem problemów w środku nocy</li>
                            <li>właścicielami projektów SaaS wymagających stabilnego uptime i przejrzystego SLA</li>
                            <li>agencjami tworzącymi strony WordPress, gdzie czas ładowania ma bezpośredni wpływ na pozycję w Google i konwersje</li>
                            <li>właścicielami sklepów WooCommerce i PrestaShop z wymaganiami dotyczącymi wydajności i bezpieczeństwa transakcji</li>
                        </ul>
                        <p>
                            Nie obiecujemy, że jesteśmy dla wszystkich. Jeśli szukasz najtańszego hostingu na rynku bez względu na jakość, mamy konkurencję, która chętnie to zaoferuje. Jeśli zależy Ci na infrastrukturze, która działa zgodnie z oczekiwaniami i wsparciu technicznym, które rozumie problem, rozmawiajmy.
                        </p>
                    </div>

                    <div className={styles.textBlock}>
                        <h2><ShieldCheck size={28} /> Bezpieczeństwo jako standard</h2>
                        <p>
                            W Joton Cloud bezpieczeństwo nie jest opcjonalnym dodatkiem do droższego planu. Każde konto hostingowe ma:
                        </p>
                        <ul className={styles.customList}>
                            <li>izolację kont na poziomie użytkownika systemowego (suExec), co uniemożliwia rozprzestrzenianie się infekcji między kontami na serwerze</li>
                            <li>firewall aplikacyjny (WAF) blokujący SQL injection, XSS i brute force</li>
                            <li>automatyczne certyfikaty SSL Let's Encrypt z odnowieniem bez udziału użytkownika</li>
                            <li>regularne skanowanie malware z powiadomieniami</li>
                            <li>ochronę DDoS na poziomie sieci i aplikacji</li>
                            <li>aktualizacje PHP, MySQL i LiteSpeed z łatkami bezpieczeństwa</li>
                        </ul>
                        <p>
                            Prowadzimy też dokumentację techniczną (Joton Wiki) z poradnikami dotyczącymi nagłówków bezpieczeństwa, konfiguracji SSL, ochrony ciasteczek i hardeningu WordPressa. Bo uważamy, że dobrze skonfigurowana strona klienta to też nasza sprawa.
                        </p>
                    </div>

                    <div className={styles.textBlock}>
                        <h2><Handshake size={28} /> Partnerzy technologiczni</h2>
                        <p>
                            Główne centrum danych dla usług hostingowych to k.pl. Infrastrukturę cloud opieramy na UpCloud z MaxIOPS storage. Serwer WWW i system cache działają na komercyjnej licencji LiteSpeed Technologies. CDN i ochronę DNS zapewnia Cloudflare.
                        </p>
                    </div>

                    <div className={styles.textBlock}>
                        <h2>Kontakt</h2>
                        <p>
                            Joton Cloud / DevView Sp. z o.o.<br />
                            NIP: PL8133871904 | KRS: 0000868264
                        </p>

                        <div className={styles.contactGrid}>
                            <div className={styles.contactCard}>
                                <div className={styles.contactIcon}>
                                    <MapPin size={24} />
                                </div>
                                <h3>Adres siedziby</h3>
                                <p>plac Wolności 13/2<br/>35-073 Rzeszów</p>
                            </div>

                            <div className={styles.contactCard}>
                                <div className={styles.contactIcon}>
                                    <Mail size={24} />
                                </div>
                                <h3>Email</h3>
                                <p><a href="mailto:info@joton.io">info@joton.io</a></p>
                            </div>

                            <div className={styles.contactCard}>
                                <div className={styles.contactIcon}>
                                    <Phone size={24} />
                                </div>
                                <h3>Telefon (sprawy handlowe)</h3>
                                <p><a href="tel:+48729847757">729 847 757</a></p>
                            </div>

                            <div className={styles.contactCard}>
                                <div className={styles.contactIcon}>
                                    <LifeBuoy size={24} />
                                </div>
                                <h3>Support</h3>
                                <p><a href="https://login.joton.io/tickets/" target="_blank" rel="noopener noreferrer">Zgłoszenia przez panel klienta</a></p>
                            </div>
                        </div>

                        <div className={styles.contactGrid} style={{ marginTop: '24px' }}>
                            <div className={styles.contactCard} style={{ gridColumn: '1 / -1' }}>
                                <div className={styles.contactIcon}>
                                    <Clock size={24} />
                                </div>
                                <h3>Godziny pracy</h3>
                                <p>
                                    Odpowiadamy na zgłoszenia w dni robocze w godzinach 9:00–17:00 (CET).<br/>
                                    Incydenty krytyczne (awarie serwera, brak dostępu do panelu) obsługujemy 24/7 przez system ticketów.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
}
