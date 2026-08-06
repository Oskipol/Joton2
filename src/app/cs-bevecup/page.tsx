"use client";

import styles from "./page.module.css";

export default function CaseStudyBeveCupPage() {
  return (
    <main className={styles.main}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Niezawodna infrastruktura chmurowa dla masowego systemu kaucyjnego
        </h1>
        <p className={styles.heroSubtitle}>Joton Cloud × BeveCup</p>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          {/* LEFT COLUMN: MAIN CONTENT */}
          <div className={styles.leftColumn}>
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Nasz Partner</h2>
              <p className={styles.text}>
                BeveCup to nowatorski system obsługi ekologicznych kubków
                wielorazowego użytku (system kaucyjny), wykorzystywany podczas
                imprez masowych, takich jak Juwenalia, duże festiwale muzyczne
                mecze piłkarskie czy koncerty stadionowe. Platforma składa się z
                dedykowanej aplikacji na terminale POS w punktach
                gastronomicznych, aplikacji mobilnej dla partnerów oraz
                potężnego systemu rozliczeniowego i analitycznego na backendzie.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Wyzwanie</h2>
              <p className={styles.text}>
                Kluczowym wyzwaniem projektu była ekstremalna nieprzewidywalność
                ruchu. Podczas wielkich wydarzeń (np. w trakcie 15-minutowej
                przerwy między koncertami), system musiał obsłużyć tysiące
                równoległych transakcji wydawania i przyjmowania zwrotów z wielu
                barów jednocześnie. Ewentualne opóźnienie w synchronizacji
                punktów POS czy, co gorsza, niedostępność systemu oznaczałyby
                gigantyczne kolejki i paraliż strefy gastronomicznej. Oczekiwano
                zatem infrastruktury gwarantującej błyskawiczną skalowalność
                oraz maksymalnie niskie opóźnienia.
              </p>

              <div className={styles.grid}>
                <div className={styles.gridItem}>
                  <p>
                    Ogromne i bardzo nagłe piki ruchu w trakcie krótkich przerw
                    koncertowych, wymuszające natychmiastowe reakcje aplikacji.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    Krytyczny wymóg ułamków sekund latencji dla terminali POS,
                    by zapewnić błyskawiczną obsługę gości przy barach bez
                    kolejek.
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    Zapewnienie spójności ogromnej ilości danych przesyłanych w
                    czasie rzeczywistym z dziesiątek rozproszonych urządzeń do
                    bazy centralnej.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Rozwiązanie</h2>
              <p className={styles.text}>
                Zespół Joton zaprojektował elastyczne środowisko w modelu
                własnej chmury obliczeniowej. Uruchomiliśmy architekturę opartą
                o wydajne load balancery oraz automatyczne skalowanie serwerów z
                backendem, które błyskawicznie adaptowały się w momencie
                wykrycia wzmożonego ruchu. Dodatkowo wdrożyliśmy bazę danych w
                architekturze klastra 3 serwerów, w celu błyskawicznego
                przetwarzania napływających transakcji w czasie rzeczywistym.
              </p>

              <div className={styles.tags}>
                <span className={styles.tag}>Skalowalna Chmura</span>
                <span className={styles.tag}>High Availability (HA)</span>
                <span className={styles.tag}>
                  Infrastruktura dla bazy danych
                </span>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Rezultat</h2>
              <p className={styles.text}>
                System BeveCup przeszedł z pełnym sukcesem sezon największych
                letnich festiwali, przetwarzając setki tysięcy operacji
                kaucyjnych z zachowaniem wzorowej płynności działania. Dzięki
                architekturze elastycznej chmury klient zyskał pełną
                niezawodność, ale również znaczną optymalizację kosztów —
                zaawansowana infrastruktura automatycznie wygaszała nadmiarowe
                zasoby w dni pozbawione wydarzeń masowych.
              </p>

              <div className={styles.grid2}>
                <div className={styles.gridItem}>
                  <p>
                    <strong>100% Uptime podczas wydarzeń</strong>
                    <br />
                    Bezawaryjna praca i natychmiastowe skalowanie zasobów w
                    trakcie ekstremalnych skoków ruchu (dziesiątki tysięcy
                    operacji na minutę).
                  </p>
                </div>
                <div className={styles.gridItem}>
                  <p>
                    <strong>Optymalizacja kosztów IT</strong>
                    <br />
                    Inteligentny autoscaling sprawił, że wysokie koszty
                    ponoszone były wyłącznie w godzinach trwania obsługiwanych
                    wydarzeń.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY INFO CARD */}
          <div className={styles.rightColumn}>
            <div className={styles.stickyCard}>
              <div className={styles.cardHeader}>
                <div
                  className={styles.logoPlaceholder}
                  style={{
                    background: "#7360FB",
                    borderColor: "#7360FB",
                    color: "#fff",
                  }}
                >
                  BC
                </div>
                <h3>BeveCup</h3>
              </div>
              <p className={styles.cardDesc}>
                Nowoczesny system zarządzania kaucją i ekologicznymi kubkami
                wielorazowymi, stworzony dla organizatorów największych imprez
                masowych i festiwali.
              </p>

              <div className={styles.metaData}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Branża</span>
                  <span className={styles.metaValue}>
                    HoReCa & live entertainment{" "}
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Typ Aplikacji</span>
                  <span className={styles.metaValue}>
                    Backend + baza danych
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Technologia</span>
                  <span className={styles.metaValue}>
                    Custom Cloud Infrastructure
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Siedziba</span>
                  <span className={styles.metaValue}>Polska</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Website URL</span>
                  <a
                    href="https://bevecup.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.metaLink}
                  >
                    bevecup.com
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
