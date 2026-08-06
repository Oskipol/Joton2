'use client';

import styles from './TextBlock.module.css';

const stats = [
  { value: '99.9%', label: 'SLA uptime' },
  { value: '<100µs', label: 'latencja NVMe' },
  { value: '10 Gbps', label: 'łącze sieciowe' },
  { value: '2019', label: 'rok założenia' },
];

export default function TextBlock() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* Header row */}
        <header className={styles.header}>
          <div className={styles.headerMeta}>
            <span className={styles.tag}>Infrastruktura</span>
            <span className={styles.rule} aria-hidden="true" />
            <span className={styles.tag}>Technologia</span>
            <span className={styles.rule} aria-hidden="true" />
            <span className={styles.tag}>Transparentność</span>
          </div>
          <h2 className={styles.headline}>
            Hosting oparty<br />
            <em className={styles.headlineEm}>na faktach.</em>
          </h2>
          <p className={styles.lede}>
            Każda decyzja architektoniczna, którą podejmujemy, wynika z konkretnych danych
            technicznych — nie z marketingowych fraz. Poniżej opisujemy dokładnie,
            jak zbudowana jest infrastruktura Joton i dlaczego te wybory mają znaczenie.
          </p>
        </header>

        {/* Stats bar */}
        <div className={styles.statsBar}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        <hr className={styles.divider} />

        {/* Body columns */}
        <div className={styles.body}>
          <div className={styles.col}>
            <h3 className={styles.subhead}>Procesory AMD Epyc — architektura serwerowa</h3>
            <p className={styles.p}>
              <span className={styles.dropcap}>N</span>
              asze serwery wyposażone są w procesory AMD Epyc z architektur Milan (Zen&nbsp;3)
              i Genoa (Zen&nbsp;4). To procesory projektowane wyłącznie z myślą o obciążeniach
              data center — nie wersje desktop z wyciętymi funkcjami, lecz pełne układy serwer
              owe z obsługą ECC RAM, wieloma kanałami pamięci i izolacją NUMA.
            </p>
            <p className={styles.p}>
              Każdy rdzeń pracuje na częstotliwości bazowej 2,0–2,45&nbsp;GHz z boostem
              do 3,7&nbsp;GHz. Przy typowych obciążeniach webowych — obsługa żądań HTTP,
              kompilacja szablonów, operacje bazodanowe — to właśnie niskie opóźnienia
              na rdzeń decydują o czasie odpowiedzi strony bardziej niż surowa liczba
              rdzeni. Architektura Zen&nbsp;4 wprowadza dodatkowo rozszerzone instrukcje AVX-512
              przydatne przy szyfrowaniu TLS i kompresji.
            </p>
            <p className={styles.p}>
              Układy Epyc obsługują do 96 rdzeni fizycznych w jednym gnieździe. Na naszych
              węzłach hostingowych przekłada się to na wysoką gęstość wirtualizacji bez
              rywalizacji o zasoby — każda maszyna wirtualna otrzymuje dedykowane rdzenie
              vCPU z gwarancją pinowania, nie współdzieloną pulę.
            </p>

            <h3 className={styles.subhead}>Pamięć masowa NVMe RAID-10</h3>
            <p className={styles.p}>
              Dyski Samsung PM9A3 i Intel P5520 to nośniki klasy enterprise w standardzie
              U.2&nbsp;NVMe. Sekwencyjny odczyt osiąga 7&nbsp;000&nbsp;MB/s, a latencja
              losowych operacji losowych mieści się poniżej 100&nbsp;µs — ponad
              100-krotnie mniej niż przy dyskach SAS. Konfiguracja RAID-10 zapewnia
              równoległość odczytu i odporność na awarię jednego nośnika bez degradacji
              wydajności.
            </p>
            <p className={styles.p}>
              Dla aplikacji WordPress oznacza to, że czas pierwszego bajtu (TTFB) ogranicza
              storage rzadziej niż logika PHP. Dla baz danych — że MySQL i PostgreSQL mogą
              utrzymywać bufory w pamięci operacyjnej bez presji na I/O. Planując pojemność
              serwera, nie musisz z góry zakładać marginesu na powolne dyski.
            </p>
          </div>

          {/* Pull quote in the gutter */}
          <aside className={styles.pullQuote}>
            <blockquote className={styles.quote}>
              „Nie nazywamy czegoś szybkim, dopóki nie możemy podać liczby. Nie nazywamy
              czegoś bezpiecznym, dopóki nie opiszemy modelu zagrożeń."
            </blockquote>
            <cite className={styles.quoteCite}>Zasada operacyjna Joton</cite>

            <div className={styles.quoteStats}>
              <div className={styles.qStat}>
                <span className={styles.qStatN}>7 000</span>
                <span className={styles.qStatU}>MB/s</span>
                <span className={styles.qStatL}>odczyt NVMe</span>
              </div>
              <div className={styles.qStat}>
                <span className={styles.qStatN}>5×</span>
                <span className={styles.qStatU} />
                <span className={styles.qStatL}>mniej CPU vs Apache (LiteSpeed)</span>
              </div>
            </div>
          </aside>

          <div className={styles.col}>
            <h3 className={styles.subhead}>LiteSpeed — serwer HTTP zaprojektowany dla PHP</h3>
            <p className={styles.p}>
              <span className={styles.dropcap}>A</span>
              pache obsługuje każde żądanie przez osobny wątek lub proces. LiteSpeed
              stosuje asynchroniczne I/O sterowane zdarzeniami — analogicznie do Nginx,
              lecz z natywną obsługą PHP przez LSAPI zamiast przez FastCGI. Wynik praktyczny:
              5-krotnie mniejsze zużycie CPU przy równoważnym ruchu i 10–20-krotnie
              szybsze ładowanie WordPress w testach cold-cache.
            </p>
            <p className={styles.p}>
              LiteSpeed Cache (LSCache) działa jako cache full-page bezpośrednio w warstwie
              serwera — przed PHP, przed bazą danych. Strony serwowane z cache'u nie
              uruchamiają interpretera PHP. Przy typowym ruchu blogowym lub e-commerce
              ponad 80% żądań jest obsługiwanych z pamięci, co pozwala utrzymać responsywność
              nawet przy ruchu skokowym (kampanie, newsletter, Hacker News effect).
            </p>
            <p className={styles.p}>
              Protokół HTTP/3 oparty na QUIC eliminuje head-of-line blocking, który
              dotykał połączeń HTTP/2 przy stratach pakietów. W praktyce różnica jest
              odczuwalna dla użytkowników mobilnych na słabszych łączach — czas
              do interactive skraca się o 15–30% przy 2% packet loss w porównaniu
              do HTTP/2 na tym samym serwerze.
            </p>

            <h3 className={styles.subhead}>SLA i monitoring — konkretne zobowiązania</h3>
            <p className={styles.p}>
              Umowa SLA na poziomie 99,9% to 8,76 godziny dopuszczalnego downtime'u
              w ciągu roku — lub 43,8 minuty miesięcznie. Monitorujemy dostępność
              z zewnętrznych lokalizacji co 60 sekund i utrzymujemy Prometheus + Grafana
              dla pełnej obserwowalności warstwy infrastruktury. PagerDuty integruje
              się z on-call rotation — czas reakcji na krytyczne alerty wynosi
              poniżej 15 minut przez całą dobę.
            </p>
            <p className={styles.p}>
              Status page publikuje historię incydentów z dokładnymi znacznikami czasu,
              przyczyną root cause i opisem podjętych działań naprawczych. Uważamy,
              że klient ma prawo wiedzieć, co się stało — nie tylko że „trwały prace
              techniczne". Transparentność po incydencie buduje więcej zaufania niż
              jego ukrywanie.
            </p>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* Footer note */}
        <footer className={styles.footer}>
          <p className={styles.footerText}>
            Datacenter: Warszawa, Polska — własna infrastruktura fizyczna, bez pośredników.
            Joton sp. z o.o. działa od 2019 roku.
          </p>
          <p className={styles.footerText}>
            Pytania techniczne? Napisz na{' '}
            <a href="mailto:support@joton.io" className={styles.footerLink}>
              support@joton.io
            </a>{' '}
            lub otwórz ticket w panelu klienta.
          </p>
        </footer>

      </div>
    </section>
  );
}
