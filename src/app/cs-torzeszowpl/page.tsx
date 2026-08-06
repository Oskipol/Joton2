"use client";

import styles from "./page.module.css";

export default function CaseStudyToRzeszowPage() {
  return (
    <main className={styles.main}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Zoptymalizowana wydajność i stabilność dla portalu regionalnego
        </h1>
        <p className={styles.heroSubtitle}>Joton Cloud × ToRzeszów.pl</p>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          {/* LEFT COLUMN: MAIN CONTENT */}
          <div className={styles.leftColumn}>
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Nasz Partner</h2>
              <p className={styles.text}>
                ToRzeszów.pl to portal informacyjny z Rzeszowa — codziennie
                kilkadziesiąt artykułów, relacje na żywo i materiały wideo.
                Dla większości czytelników z regionu to pierwsze miejsce,
                gdzie sprawdzają, co się dzieje w mieście.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Wyzwanie</h2>
              <p className={styles.text}>
                Stary serwer nie radził sobie ze skokami ruchu. Każda większa
                wiadomość — wypadek, wyniki wyborów, mecz lokalnej drużyny —
                kończyła się spowolnieniem albo błędami 502/503. Testy Locust
                przy zaledwie 50 jednoczesnych użytkownikach pokazały medianę
                odpowiedzi 12&nbsp;000&nbsp;ms i przepustowość 3,56&nbsp;req/s.
                Serwer praktycznie stawał.
              </p>

              <div className={styles.grid}>
                <div className={styles.gridItem}>
                  <p>
                    Mediana odpowiedzi 12&nbsp;s przy 50 użytkownikach,
                    przepustowość poniżej 4&nbsp;req/s. Ruch z mediów
                    społecznościowych powodował całkowitą niedostępność strony.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    GTmetrix grade C, Performance 61%, LCP 2,2&nbsp;s,
                    Total Blocking Time 381&nbsp;ms. Strona ładowała się na tyle
                    długo, że część czytelników rezygnowała zanim zobaczył treść.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    TTFB 1,6&nbsp;s, Backend Duration 1,5&nbsp;s — każde żądanie
                    trafiało do PHP i bazy danych od zera. Brak cache'owania
                    na poziomie serwera.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Rozwiązanie</h2>
              <p className={styles.text}>
                Audyt wykazał brak cache'owania na poziomie serwera — stąd
                tak wysokie TTFB i Backend Duration. Zaplanowaliśmy migrację
                na izolowane środowisko bez przerwy w działaniu portalu.
                Zmiany objęły trzy warstwy:
              </p>
              <p className={styles.text}>
                <strong>Warstwa serwera HTTP.</strong> Apache zastąpiliśmy
                LiteSpeed z obsługą PHP przez LSAPI i uruchomiliśmy LiteSpeed
                Cache (LSCache) jako full-page cache. Strony z cache'u omijają
                PHP i bazę danych całkowicie. Backend Duration spadł
                z 1&nbsp;500&nbsp;ms do 53&nbsp;ms już po pierwszym etapie.
              </p>
              <p className={styles.text}>
                <strong>Redis object cache.</strong> Wyniki zapytań MySQL
                trafiają do pamięci Redis. Przy portalu newsowym, gdzie wiele
                żądań dotyczy tych samych artykułów i kategorii, hit rate
                przekracza 90%.
              </p>
              <p className={styles.text}>
                <strong>Izolacja zasobów.</strong> Przeniesienie ze
                współdzielonego hostingu na dedykowane środowisko usunęło
                efekt "głośnego sąsiada" — losowe spowolnienia z powodu
                aktywności innych klientów na tym samym serwerze.
              </p>

              <div className={styles.tags}>
                <span className={styles.tag}>Migracja Cloud</span>
                <span className={styles.tag}>LiteSpeed & LSCache</span>
                <span className={styles.tag}>Redis Object Cache</span>
                <span className={styles.tag}>Izolacja zasobów</span>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Wyniki — dane z testów</h2>
              <p className={styles.text}>
                Locust po migracji przy 300 jednoczesnych użytkownikach
                (6× więcej niż w teście przed): mediana 780&nbsp;ms,
                przepustowość 304&nbsp;req/s — wzrost 85-krotny, mediana
                skrócona 15-krotnie.
              </p>
              <p className={styles.text}>
                GTmetrix z Londynu (Chrome 142, Lighthouse 12.61), raport
                z 26 maja 2026: Grade A, Performance 97%, Structure 94%.
                Przed migracją: Grade C, Performance 61%.
              </p>

              <div className={styles.grid2}>
                <div className={styles.gridItem}>
                  <p>
                    <strong>85× wyższa przepustowość</strong>
                    <br />
                    3,56&nbsp;req/s → 304&nbsp;req/s. Serwer obsługuje teraz
                    ruch, który wcześniej powodował całkowitą niedostępność.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    <strong>LCP: 2,2&nbsp;s → 894&nbsp;ms</strong>
                    <br />
                    Largest Contentful Paint skrócony o 59%. GTmetrix grade
                    zmieniony z C (61%) na A (97%).
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    <strong>FCP: 1,9&nbsp;s → 669&nbsp;ms</strong>
                    <br />
                    First Contentful Paint skrócony o 65%. Czytelnicy widzą
                    treść przed upływem sekundy.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    <strong>Backend Duration: 1&nbsp;500&nbsp;ms → 51&nbsp;ms</strong>
                    <br />
                    30-krotne przyspieszenie backendu dzięki LSCache i Redis.
                    TTFB spadł z 1,6&nbsp;s do kilkudziesięciu milisekund.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    <strong>Total Blocking Time: 381&nbsp;ms → 124&nbsp;ms</strong>
                    <br />
                    Skrócenie TBT o 67%. Strona staje się interaktywna
                    szybciej, co przekłada się na Core Web Vitals.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    <strong>Mediana odpowiedzi: 12&nbsp;000&nbsp;ms → 780&nbsp;ms</strong>
                    <br />
                    15-krotne skrócenie przy 6× większym obciążeniu testowym.
                    P95 po migracji: 1&nbsp;800&nbsp;ms.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Rezultat</h2>
              <p className={styles.text}>
                Strona wytrzymuje teraz ruch z mediów społecznościowych bez
                timeoutów. Redakcja nie walczy z kokpitem podczas publikowania
                artykułów. Liczby to potwierdzają — ale różnicę widać też
                po prostu w codziennej pracy zespołu.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY INFO CARD */}
          <div className={styles.rightColumn}>
            <div className={styles.stickyCard}>
              <div className={styles.cardHeader}>
                <div className={styles.logoPlaceholder}>TR</div>
                <h3>ToRzeszów.pl</h3>
              </div>
              <p className={styles.cardDesc}>
                Portal informacyjny aglomeracji rzeszowskiej. Wiadomości,
                reportaże i relacje na żywo z Rzeszowa i Podkarpacia.
              </p>

              <div className={styles.metaData}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Branża</span>
                  <span className={styles.metaValue}>Media & Wydawnictwo</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Zasięg miesięczny</span>
                  <span className={styles.metaValue}>
                    300 000+ unikalnych czytelników
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Technologia</span>
                  <span className={styles.metaValue}>WordPress CMS</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Siedziba</span>
                  <span className={styles.metaValue}>Rzeszów, Polska</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Narzędzia testowe</span>
                  <span className={styles.metaValue}>
                    Locust, GTmetrix, Lighthouse 12.61
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Website URL</span>
                  <a
                    href="https://torzeszow.pl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.metaLink}
                  >
                    www.torzeszow.pl
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
