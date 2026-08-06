"use client";

import styles from './page.module.css';

export default function CoToJestWordPressPage() {
    return (
        <main className={styles.main}>
            {/* HERO SECTION */}
            <section className={styles.hero}>
                <span className={styles.heroLabel}>Baza wiedzy</span>
                <h1 className={styles.heroTitle}>Co to jest WordPress?</h1>
                <p className={styles.heroText}>
                    WordPress to system zarządzania treścią (CMS) napisany w PHP, działający na bazie danych MySQL lub MariaDB. Powstał w 2003 roku jako prosta platforma blogowa. Dziś obsługuje około 43% wszystkich stron internetowych na świecie — więcej niż kolejne pięć najpopularniejszych CMS-ów razem wziętych. Kod jest otwarty (licencja GPLv2), więc możesz go pobrać, modyfikować i używać bez opłat licencyjnych.
                </p>
            </section>

            <section className={styles.articleSection}>
                <div className={styles.content}>
                    <h2>WordPress.org a WordPress.com</h2>
                    <p>To rozróżnienie jest nieoczywiste i często mylone, więc warto je rozumieć przed podjęciem jakichkolwiek decyzji.</p>
                    <p><strong>WordPress.org</strong> to oprogramowanie do samodzielnej instalacji na własnym serwerze. Masz pełną kontrolę nad kodem, wtyczkami, motywami i danymi. O tym właśnie mówi większość poradników w internecie.</p>
                    <p><strong>WordPress.com</strong> to komercyjna platforma hostingowa zbudowana na tym samym silniku. W darmowym planie nie możesz instalować własnych wtyczek, Twoja strona ma adres w stylu wpcomuser.wordpress.com, a na jej treściach wyświetlają się reklamy innych firm. Płatne plany zaczynają się od kilkunastu dolarów miesięcznie i stopniowo odblokowują kolejne możliwości.</p>
                    <p>Jeśli planujesz własny projekt — blog, sklep, stronę firmową — w praktyce niemal zawsze lepsza jest samodzielna instalacja WordPress.org na własnym hostingu. Masz pełną swobodę przy niższym koszcie całkowitym.</p>

                    <h2>Wymagania techniczne</h2>
                    <p>WordPress potrzebuje PHP w wersji co najmniej 7.4, choć zalecana jest 8.1 lub 8.2. Różnica ma znaczenie praktyczne: PHP 8.2 wykonuje typowy kod WordPress około 20–30% szybciej niż PHP 7.4. Do przechowywania treści potrzebna jest baza danych MySQL 5.7+ lub MariaDB 10.4+. Jako serwer WWW sprawdzi się Apache (najczęściej spotykany), Nginx lub LiteSpeed — ten ostatni w połączeniu z wtyczką LSCache daje zauważalne przyspieszenie przy większym ruchu.</p>
                    <p>Minimalne wymagania pamięci RAM to 128 MB dla PHP, ale w praktyce przy kilku wtyczkach potrzeba 256–512 MB. Słaby hosting potrafi zmarnować nawet dobrze napisany kod.</p>

                    <h2>Do czego służy WordPress?</h2>
                    <h3>Blog i portal informacyjny</h3>
                    <p>WordPress wyrósł z blogerki i nadal robi to najlepiej. Wbudowany edytor blokowy Gutenberg pozwala tworzyć artykuły, serie wpisów, kategorie i tagi bez pisania linii kodu. Na WordPress działają też witryny z dziesiątkami tysięcy artykułów — TechCrunch to przykład, który często się tu pojawia.</p>
                    
                    <h3>Strona firmowa i portfolio</h3>
                    <p>Przy użyciu jednego z kilku tysięcy dostępnych motywów można zbudować wizytówkę firmy, stronę usługową lub portfolio w kilka godzin. Motywy darmowe są do prostych zastosowań; płatne (30–100 USD za licencję) dają więcej opcji layoutu i wsparcie autora.</p>

                    <h3>Sklep internetowy</h3>
                    <p>Wtyczka WooCommerce — open source i darmowa — zamienia WordPress w platformę e-commerce obsługującą fizyczne i cyfrowe produkty, płatności kartą i BLIK-iem przez Stripe czy Przelewy24, zarządzanie zamówieniami i stanem magazynowym. Według danych BuiltWith, WooCommerce ma około 38% udziału wśród wszystkich sklepów internetowych na świecie.</p>

                    <h3>Platformy kursów i serwisy z subskrypcjami</h3>
                    <p>WordPress obsługuje też bardziej złożone struktury: portale z wieloma sekcjami, platformy kursów online (LearnDash, LifterLMS), serwisy z płatnym dostępem. Przy odpowiedniej konfiguracji i dobrym hostingu radzi sobie z ruchem rzędu setek tysięcy odsłon dziennie. Powyżej tego progu zaczyna się potrzeba bardziej zaawansowanej architektury.</p>

                    <h2>Jak uruchomić stronę na WordPress?</h2>
                    <p>Potrzebujesz domeny i hostingu. Domena to adres Twojej strony (np. twojafirma.pl) — rejestracja kosztuje od kilku do kilkudziesięciu złotych rocznie, zależnie od rozszerzenia. Krótka, łatwa do zapamiętania i bez znaków specjalnych to minimum.</p>
                    <p>Hosting to serwer przechowujący pliki strony i bazę danych. WordPress nie ma wygórowanych wymagań dla małych projektów, ale strony z dużym ruchem lub rozbudowanymi wtyczkami potrzebują więcej zasobów.</p>
                    <p>Trzy podstawowe opcje:</p>
                    <ul>
                        <li><strong>Hosting współdzielony</strong> — jeden fizyczny serwer, wiele kont. Koszt od kilku do kilkudziesięciu złotych miesięcznie. Odpowiedni dla małych stron z niskim ruchem. Przy skokach ruchu zasoby są współdzielone, więc strona może działać wolniej.</li>
                        <li><strong>VPS (Virtual Private Server)</strong> — dedykowana część serwera z gwarantowanymi zasobami CPU i RAM. Daje kontrolę nad konfiguracją i przewidywalną wydajność. Ceny od około 30 do 80 PLN miesięcznie.</li>
                        <li><strong>Managed WordPress</strong> — hosting skonfigurowany pod WordPress z automatycznymi aktualizacjami, backupami i cache'owaniem. Koszt wyższy, nakład czasu na administrację niższy.</li>
                    </ul>

                    <h2>Instalacja WordPress — jak to wygląda w praktyce</h2>
                    <ol>
                        <li>Zarejestruj domenę i wykup hosting.</li>
                        <li>Utwórz bazę danych MySQL w panelu hostingowym.</li>
                        <li>Pobierz WordPress z wordpress.org/download i wgraj pliki przez FTP lub menedżer plików.</li>
                        <li>Otwórz domenę w przeglądarce — uruchomi się kreator instalacji. Podaj dane bazy danych, login i hasło administratora.</li>
                        <li>Zaloguj się pod adresem twojadomena.pl/wp-admin.</li>
                    </ol>
                    <p>Większość firm hostingowych oferuje instalację jednym kliknięciem przez Softaculous lub Installatron — cały proces zajmuje wtedy kilka minut.</p>

                    <h2>Panel administracyjny</h2>
                    <p>Po zalogowaniu trafiasz do kokpitu. Znajdziesz tam sekcje: Wpisy (artykuły z kategoriami i tagami), Strony (podstrony statyczne), Media (biblioteka plików), Komentarze, Wygląd, Wtyczki, Użytkownicy i Ustawienia. Poziomy uprawnień są pięć: administrator, redaktor, autor, współpracownik i abonent.</p>
                    <p>Edytor Gutenberg działa na zasadzie bloków — akapit, obraz, cytat, tabela, formularz — każdy element to osobny blok, który możesz przeciągać i konfigurować. Do codziennej pracy z treścią nie potrzebujesz HTML ani CSS.</p>

                    <h2>Wtyczki i motywy</h2>
                    <p>Oficjalne repozytorium na wordpress.org zawiera ponad 59 000 darmowych wtyczek i ponad 11 000 motywów. Kilka kategorii, które pojawiają się na większości instalacji:</p>
                    <ul>
                        <li>Formularze kontaktowe: Contact Form 7, WPForms</li>
                        <li>SEO: Yoast SEO, Rank Math</li>
                        <li>Cache i wydajność: W3 Total Cache, WP Rocket, LiteSpeed Cache</li>
                        <li>Bezpieczeństwo: Wordfence, iThemes Security</li>
                        <li>Sklep: WooCommerce i kilkaset rozszerzeń do niego</li>
                    </ul>
                    <p>Płatne wtyczki i motywy poza oficjalnym repozytorium (Themeforest, Codecanyon) kosztują zazwyczaj 20–80 USD za licencję na jedną stronę lub działają w modelu subskrypcyjnym.</p>

                    <h2>Wydajność — gdzie WordPress zyskuje, gdzie traci</h2>
                    <p>Szybkość ładowania strony wpływa na pozycje w Google i na konwersję. Kilka czynników ma tu największe znaczenie.</p>
                    <p>Serwer i wersja PHP to fundament. Różnica między słabym shared hostingiem a VPS z dobrą konfiguracją to często kilkaset milisekund czasu odpowiedzi serwera (TTFB) — widoczne w testach Google PageSpeed.</p>
                    <p>Cache (WP Rocket lub LiteSpeed Cache) potrafi skrócić czas ładowania o 50–70% przez serwowanie gotowych, statycznych kopii stron zamiast generowania ich za każdym razem od nowa.</p>
                    <p>CDN — serwowanie statycznych plików (obrazy, CSS, JS) z sieci CDN jak Cloudflare skraca czas pobierania dla użytkowników z różnych lokalizacji.</p>
                    <p>Optymalizacja obrazów to najprostszy sposób na przyspieszenie. Nieoptymalizowane grafiki to najczęstszy powód wolnych stron WordPress. Wtyczki Smush lub ShortPixel kompresują obrazy automatycznie przy wgrywaniu.</p>
                    <p>Liczba wtyczek nie jest tu czynnikiem decydującym — liczy się jakość ich kodu. Pięć dobrze napisanych wtyczek może działać szybciej niż dwie słabe.</p>

                    <h2>Bezpieczeństwo</h2>
                    <p>Popularność WordPress ma swoją cenę: to najczęściej atakowana platforma CMS. Według danych WPScan, ponad 97% znanych luk bezpieczeństwa pochodzi z wtyczek i motywów, nie z rdzenia systemu. Innymi słowy — zainstalowana paczka motywów z niepewnego źródła to większe ryzyko niż sam WordPress.</p>
                    <p>Kilka rzeczy, które faktycznie pomagają:</p>
                    <ul>
                        <li>Aktualizacje rdzenia, wtyczek i motywów — większość ataków wykorzystuje znane luki w przestarzałych wersjach. To najważniejszy punkt na tej liście.</li>
                        <li>Silne hasło i 2FA dla konta administratora. Ataki brute-force na wp-admin są powszechne, a proste hasło to otwarte drzwi.</li>
                        <li>Limit prób logowania — wtyczki Limit Login Attempts lub Wordfence blokują automatyczne ataki słownikowe.</li>
                        <li>Codzienny backup bazy danych i plików do zewnętrznej lokalizacji. Przy ataku lub awarii możesz przywrócić stronę w kilkanaście minut, jeśli masz backup. Bez backupu — tracisz wszystko.</li>
                        <li>Certyfikat SSL przez Let's Encrypt — bezpłatny, automatycznie odnawiany, szyfruje połączenie między przeglądarką a serwerem. W 2025 roku brak HTTPS to sygnał alarmowy dla użytkowników i wyszukiwarek.</li>
                        <li>Firewall WAF (Wordfence lub Cloudflare) filtruje złośliwy ruch, zanim dotrze do aplikacji.</li>
                    </ul>

                    <h2>Co wziąć pod uwagę przy wyborze hostingu dla WordPress</h2>
                    <ul>
                        <li><strong>Wersja PHP:</strong> minimum 8.0, najlepiej 8.1 lub 8.2 z włączonym OPcache. Starsze wersje są wolniejsze i przestają otrzymywać poprawki bezpieczeństwa.</li>
                        <li><strong>Baza danych:</strong> MySQL 5.7+ lub MariaDB 10.3+.</li>
                        <li><strong>Pamięć RAM:</strong> minimum 256 MB przydzielonych dla PHP. Przy WooCommerce z kilkudziesięcioma rozszerzeniami — 512 MB lub więcej.</li>
                        <li><strong>Serwer WWW:</strong> Apache z mod_rewrite lub Nginx poprawnie obsługują permalinki WordPress. LiteSpeed daje lepsze wyniki razem z wtyczką LSCache.</li>
                        <li><strong>Backup:</strong> automatyczny, codziennie, z możliwością przywrócenia jednym kliknięciem — nie tylko pobierania archiwum na dysk.</li>
                        <li><strong>Certyfikat SSL:</strong> bezpłatny Let's Encrypt lub komercyjny, z automatycznym odnowieniem.</li>
                        <li><strong>Izolacja kont:</strong> na hostingu współdzielonym izolacja kont oznacza, że jeśli jedna strona na serwerze zostanie zainfekowana, inne konta są chronione. Bez izolacji infekcja może się rozprzestrzeniać między sąsiednimi witrynami.</li>
                    </ul>

                    <h2>Zalety WordPress</h2>
                    <p>WordPress jest darmowy i otwarty. Ogromna baza wtyczek i motywów (ponad 59 000 wtyczek w oficjalnym repozytorium) sprawia, że niemal każdą funkcję można dodać bez pisania kodu od zera. Do codziennej pracy z treścią nie potrzebujesz znajomości programowania. System uprawnień użytkowników daje elastyczność przy pracy z zespołem. Instalacja na własnym hostingu daje pełną kontrolę nad danymi, kodem i konfiguracją. Duża społeczność oznacza łatwy dostęp do programistów i gotowych rozwiązań.</p>

                    <h2>Wady i ograniczenia</h2>
                    <p>WordPress wymaga regularnych aktualizacji — zaniedbanie ich zwiększa ryzyko włamania. Rozbudowane instalacje z dużą liczbą wtyczek mogą działać wolno na słabym hostingu. Zaawansowane modyfikacje wymagają znajomości PHP, HTML i CSS. Koszt wtyczek premium rośnie z liczbą stron i rozszerzeń. Przy bardzo dużym ruchu (miliony odsłon miesięcznie) prosta instalacja wymaga dodatkowej konfiguracji — obiektowy cache Redis lub Memcached, load balancing.</p>
                </div>
            </section>
        </main>
    );
}
