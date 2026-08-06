"use client";

import styles from './page.module.css';
import { Server } from 'lucide-react';

export default function HostingInternetowyPage() {
    return (
        <main className={styles.main}>
            {/* HERO SECTION */}
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <Server size={16} />
                    Wiedza i Porady
                </span>
                <h1 className={styles.heroTitle}>Hosting do WordPress <span>i nie tylko</span></h1>
                <p className={styles.heroText}>
                    Kompleksowy poradnik na temat hostingu internetowego. Dowiedz się, czym jest, 
                    na co zwrócić uwagę przy wyborze i jak dopasować odpowiednie rozwiązanie do swoich potrzeb.
                </p>
            </section>

            {/* ARTICLE CONTENT */}
            <article className={styles.article}>
                <h2>Hosting WWW – co to takiego?</h2>
                <p>
                    Hosting WWW (inaczej: hosting internetowy) to usługa polegająca na udostępnieniu przestrzeni na serwerze, 
                    gdzie przechowywane są pliki, bazy danych i zasoby potrzebne do działania strony internetowej. 
                    Bez hostingu strona istnieje tylko lokalnie, na dysku komputera, niedostępna dla nikogo w sieci.
                </p>
                <p>
                    Firmy hostingowe utrzymują serwery w swoich centrach danych i zapewniają stałe zasilanie, chłodzenie, 
                    łącza internetowe i fizyczne zabezpieczenia. Klient kupuje dostęp do wydzielonej przestrzeni, 
                    bez zajmowania się infrastrukturą. Hosting współdzielony (shared hosting) jest znacznie tańszy 
                    od dedykowanych serwerów, bo koszty sprzętu i utrzymania rozkładają się na wielu użytkowników.
                </p>
                <p>
                    Dostawca hostingu zazwyczaj oferuje też rejestrację domeny, czyli unikalnego adresu internetowego 
                    w formacie <code>twoja-firma.pl</code>, który wskazuje użytkownikom i wyszukiwarkom lokalizację 
                    Twojej strony w sieci.
                </p>

                <h2>Dobry hosting – czego szukać?</h2>
                
                <h3>Dostępność i niezawodność (uptime)</h3>
                <p>
                    Uptime to procent czasu, w którym serwer działa i strona jest dostępna dla użytkowników. 
                    Standardem branżowym jest 99,9%, co przekłada się na maksymalnie ~8,7 godziny przestoju w ciągu roku. 
                    Na poziomie 99,5% to już 43 godziny rocznie, czyli potencjalnie kilkanaście niedostępnych godzin w roku w godzinach szczytu.
                </p>
                <p>Dobry dostawca hostingu:</p>
                <ul>
                    <li>publikuje historię uptime i incydentów (status page)</li>
                    <li>ma zdefiniowane SLA z konkretnymi wartościami procentowymi</li>
                    <li>używa redundantnych systemów (zasilanie awaryjne, wielokrotne łącza internetowe)</li>
                    <li>monitoruje serwery 24/7 z alertami i procedurami reakcji</li>
                </ul>
                <p>Oferty z uptime "do 99%" bez żadnej precyzji to zazwyczaj brak realnej gwarancji.</p>

                <h3>Wydajność i szybkość ładowania strony</h3>
                <p>
                    Czas ładowania strony wpływa bezpośrednio na konwersje i pozycję w Google. 
                    Według danych Google każda sekunda opóźnienia zwiększa współczynnik odrzuceń o ok. 20%. 
                    Core Web Vitals (LCP, FID, CLS) są czynnikiem rankingowym od 2021 roku.
                </p>
                <p>Elementy decydujące o wydajności hostingu:</p>
                
                <div className={styles.tableWrapper}>
                    <table>
                        <thead>
                            <tr>
                                <th>Element</th>
                                <th>Wpływ na wydajność</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Typ dysku</strong></td>
                                <td>NVMe SSD: odczyt 7000 MB/s, latencja &lt;100 µs; HDD: 150 MB/s, latencja 5–10 ms</td>
                            </tr>
                            <tr>
                                <td><strong>Procesor</strong></td>
                                <td>AMD Epyc lub Intel Xeon — liczba rdzeni i częstotliwość zegarowa</td>
                            </tr>
                            <tr>
                                <td><strong>RAM</strong></td>
                                <td>Ilość pamięci na konto — ważne przy PHP i bazach danych</td>
                            </tr>
                            <tr>
                                <td><strong>Serwer WWW</strong></td>
                                <td>LiteSpeed zużywa 5× mniej CPU niż Apache przy tej samej liczbie zapytań</td>
                            </tr>
                            <tr>
                                <td><strong>Cache</strong></td>
                                <td>Redis, Memcached, OPcache — skraca czas odpowiedzi PHP o 60–90%</td>
                            </tr>
                            <tr>
                                <td><strong>CDN</strong></td>
                                <td>Serwowanie zasobów statycznych z węzłów bliżej użytkownika</td>
                            </tr>
                            <tr>
                                <td><strong>PHP</strong></td>
                                <td>Wersja 8.x z OPcache daje 2–3× lepszą wydajność niż PHP 7.x</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <p>
                    Dla WordPress najlepiej sprawdza się LiteSpeed z wtyczką LiteSpeed Cache. 
                    Natywna integracja z serwerem pozwala osiągnąć TTFB (Time To First Byte) poniżej 200 ms 
                    nawet przy ruchu dynamicznym.
                </p>

                <h3>Bezpieczeństwo</h3>
                <p>
                    Hosting WWW jest pierwszą linią obrony przed atakami. Strona skompromitowana przez złośliwe 
                    oprogramowanie może trafić na czarne listy Google i antywirusów, a przywrócenie reputacji domeny trwa tygodnie.
                </p>
                <p>
                    Certyfikat SSL (HTTPS) to już standard — Let's Encrypt jest darmowy, a brak HTTPS to ostrzeżenie 
                    w Chrome i sygnał dla Google. Ważniejszy, i częściej pomijany w ofertach, jest firewall aplikacyjny (WAF), 
                    który blokuje SQL injection, XSS i próby brute force zanim zapytanie dotrze do aplikacji.
                </p>
                <p>
                    Na hostingu współdzielonym warto sprawdzić, czy konta są od siebie izolowane. Każde powinno działać 
                    jako osobny użytkownik systemowy. Bez tej izolacji infekcja złośliwym oprogramowaniem na jednej stronie 
                    może objąć wszystkie konta na serwerze.
                </p>
                <p>
                    Pozostałe rzeczy do weryfikacji: ochrona DDoS na poziomie sieci, regularne skanowanie malware 
                    z powiadomieniami, bieżące aktualizacje PHP, MySQL i serwera WWW z łatkami bezpieczeństwa.
                </p>
                <p><strong>Brak izolacji kont (suExec lub analogicznego mechanizmu) to realne ryzyko dla każdej strony na serwerze — nie tylko Twojej.</strong></p>

                <h3>Kopie zapasowe</h3>
                <p>
                    Backup to ostatnia deska ratunku przy włamaniu, błędzie w kodzie lub przypadkowym usunięciu danych. 
                    Brak kopii zapasowych zamienia incydent w katastrofę.
                </p>
                <p>Czego szukać:</p>
                <ul>
                    <li>codzienne kopie zapasowe jako minimum, najlepiej kilka razy na dobę</li>
                    <li>przechowywanie kopii przez co najmniej 7–14 dni (umożliwia cofnięcie się do stanu sprzed tygodniowego incydentu)</li>
                    <li>kopie na osobnym fizycznym serwerze lub w innym centrum danych — backup na tym samym dysku co strona nie chroni przed awarią sprzętu</li>
                    <li>możliwość samodzielnego przywrócenia przez panel, bez kontaktu z supportem, w kilka minut</li>
                    <li>tworzenie kopii ręcznie na żądanie, przed wdrożeniem aktualizacji lub zmianami w bazie danych</li>
                </ul>

                <h3>Wsparcie techniczne</h3>
                <p>
                    Przy problemach z hostingiem liczy się czas reakcji, nie sama obietnica "24/7 support". 
                    Formularz kontaktowy z odpowiedzią po 48 godzinach nie jest wsparciem w nagłych przypadkach.
                </p>
                <p>Pytania, które warto zadać przed zakupem:</p>
                <ul>
                    <li>Jaki jest deklarowany czas pierwszej odpowiedzi? (SLA na support)</li>
                    <li>Czy obsługa jest dostępna przez czat na żywo, telefon, tickety?</li>
                    <li>Czy support ma kompetencje techniczne (serwer, PHP, MySQL, WordPress) czy tylko sprzedażowe?</li>
                    <li>Czy możliwy jest kontakt w języku polskim?</li>
                </ul>
                <p>Dobry support techniczny rozwiązuje problem przy pierwszym kontakcie, nie przerzuca zgłoszenia między działami.</p>

                <h3>Panel zarządzania</h3>
                <p>
                    Panel kontrolny to interfejs, przez który zarządzasz stroną, bazami danych, skrzynkami e-mail 
                    i certyfikatami SSL. Różni dostawcy używają różnych rozwiązań:
                </p>

                <div className={styles.tableWrapper}>
                    <table>
                        <thead>
                            <tr>
                                <th>Panel</th>
                                <th>Charakterystyka</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>cPanel</strong></td>
                                <td>Najpopularniejszy, bardzo rozbudowany, duże zasoby pomocy online</td>
                            </tr>
                            <tr>
                                <td><strong>DirectAdmin</strong></td>
                                <td>Lżejszy od cPanel, prosty interfejs, szybko działa nawet na słabszym sprzęcie</td>
                            </tr>
                            <tr>
                                <td><strong>Plesk</strong></td>
                                <td>Popularny w środowiskach Windows i Linux, dobra integracja z WordPress Toolkit</td>
                            </tr>
                            <tr>
                                <td><strong>ISPconfig</strong></td>
                                <td>Open source, często używany przez mniejszych dostawców</td>
                            </tr>
                            <tr>
                                <td><strong>Własne panele</strong></td>
                                <td>Zróżnicowane — warto sprawdzić przed zakupem</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p>
                    Dla WordPress warto zwrócić uwagę na dostępność WordPress Toolkit (automatyczne aktualizacje, 
                    staging, klonowanie instalacji) lub LiteSpeed Cache Manager.
                </p>

                <h3>Lokalizacja serwerów</h3>
                <p>
                    Fizyczna lokalizacja serwera wpływa na latencję, czyli czas potrzebny na przesłanie danych między 
                    serwerem a przeglądarką użytkownika. Dla polskich odbiorców serwery w Warszawie lub Niemczech 
                    (Frankfurt, Düsseldorf) dają latencję rzędu 5–30 ms. Serwery w USA to 80–150 ms do polskiego użytkownika.
                </p>
                <p>
                    Latencja ma znaczenie dla czasu odpowiedzi serwera (TTFB), pozycji w lokalnych wynikach Google 
                    (geolokalizacja serwera jest jednym z sygnałów) i odczuwalnej szybkości strony.
                </p>

                <h3>Skalowalność</h3>
                <p>
                    Potrzeby hostingowe zmieniają się wraz z rozwojem strony. Sklep uruchomiony na planie za 30 PLN/miesiąc 
                    może po roku potrzebować zasobów VPS za 150 PLN/miesiąc.
                </p>
                <p>Dobry dostawca umożliwia migrację między planami bez przestoju, przez panel lub automatycznie przy przekroczeniu limitów. Warto sprawdzić:</p>
                <ul>
                    <li>Czy można przejść na wyższy plan bez migracji danych?</li>
                    <li>Jakie są limity zasobów (CPU, RAM, transfer, liczba baz danych)?</li>
                    <li>Co się dzieje przy ich przekroczeniu — throttling, przestój strony czy automatyczne rozszerzenie?</li>
                </ul>

                <h3>Dodatkowe funkcje warte uwagi</h3>
                <ul>
                    <li>certyfikat SSL (Let's Encrypt) bez dodatkowych opłat — powinien być standardem, nie opcją płatną</li>
                    <li>firmowe skrzynki e-mail na własnej domenie (imie@firma.pl)</li>
                    <li>automatyczny instalator WordPress, Joomla, PrestaShop</li>
                    <li>środowisko testowe (staging) do sprawdzania zmian przed wdrożeniem na produkcję</li>
                    <li>SSH i WP-CLI dla programistów zarządzających WordPressem z terminala</li>
                    <li>możliwość wyboru wersji PHP na poziomie konta lub domeny</li>
                    <li>bazy MySQL/MariaDB z dostępem przez phpMyAdmin lub zewnętrzne narzędzia</li>
                    <li>obsługa HTTP/3 i QUIC, które skracają czas nawiązania połączenia</li>
                </ul>

                <h2>Na co uważać przy wyborze hostingu</h2>
                <p>
                    <strong>Czas testowy i polityka zwrotów.</strong> Wielu dostawców oferuje 30-dniową gwarancję zwrotu pieniędzy. 
                    To wystarczający czas na testy wydajności i wsparcia przed podjęciem długoterminowej decyzji.
                </p>
                <p>
                    <strong>Ceny po pierwszym roku.</strong> Oferty promocyjne (np. 1 PLN/miesiąc przez pierwszy rok) 
                    często kończą się podwyżką do regularnej ceny, dwu- lub trzykrotnie wyższej. Sprawdź cennik na kolejne lata przed zakupem.
                </p>
                <p>
                    <strong>Zasoby "nieograniczone".</strong> Hosting z "nieograniczonym transferem" i "nieograniczoną przestrzenią" 
                    zazwyczaj ma ukryte limity CPU i liczby procesów. Przy większym ruchu konto może zostać zawieszone 
                    za "nadmierne zużycie zasobów". Transparentny dostawca podaje konkretne wartości.
                </p>
                <p>
                    <strong>Lokalizacja wsparcia.</strong> Wsparcie techniczne przez chatbot lub outsourcowany call center 
                    działa inaczej niż lokalny zespół znający specyfikę polskich wymagań (fakturowanie VAT, domeny .pl, rejestracje u NASK).
                </p>

                <h2>Hosting a WordPress – co ma znaczenie</h2>
                <p>
                    WordPress obsługuje ok. 43% wszystkich stron w sieci. Środowisko hostingowe ma bezpośredni wpływ 
                    na jego wydajność i stabilność.
                </p>
                <p>
                    WordPress 6.x działa najlepiej na PHP 8.2 z OPcache — starsze wersje PHP są obsługiwane, ale wolniejsze. 
                    Do baz danych warto mieć MariaDB 10.6+ lub MySQL 8.0 z pełną obsługą UTF8MB4. LiteSpeed lub nginx 
                    radzą sobie z ruchem lepiej niż klasyczny Apache. Cache obiektów (Redis lub Memcached) przyspiesza 
                    zapytania do bazy danych. WP-CLI umożliwia zarządzanie WordPressem z terminala bez logowania do panelu. 
                    Staging pozwala testować aktualizacje wtyczek i motywów przed wdrożeniem na produkcję.
                </p>
                <p>
                    Dla sklepów WooCommerce z dużym katalogiem produktów i ruchem powyżej kilku tysięcy sesji dziennie 
                    hosting współdzielony może być niewystarczający. W takim przypadku warto rozważyć VPS lub hosting 
                    zarządzany dedykowany pod WordPress.
                </p>
            </article>
        </main>
    );
}
