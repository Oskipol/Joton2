"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

// Helper for formatting prices
const formatPrice = (netto: number | string, isBrutto: boolean) => {
  if (typeof netto === "string") return netto; // for "Darmowy" etc.

  if (!isBrutto) return `${netto.toFixed(2).replace(".", ",")} zł`;

  const withTax = netto * 1.23;
  const roundedTo10Gr = Math.round(withTax * 10) / 10;
  return `${roundedTo10Gr.toFixed(2).replace(".", ",")} zł`;
};

export default function CennikPage() {
  const [isBrutto, setIsBrutto] = useState(false);
  const [activeSection, setActiveSection] = useState("hosting");

  useEffect(() => {
    const ids = ["hosting", "vps", "domeny", "ssl"];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-20% 0px -70% 0px" },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Data definitions
  const hostingData = [
    {
      name: "Micro",
      capacity: "5GB",
      sites: "1",
      email: "1",
      cpu: "x1",
      ram: "1GB",
      iops: "2000",
      processes: "10",
      priceNetto: 50,
    },
    {
      name: "Mini",
      capacity: "50GB",
      sites: "10",
      email: "10",
      cpu: "x1",
      ram: "1GB",
      iops: "2000",
      processes: "20",
      priceNetto: 180,
    },
    {
      name: "Maxi",
      capacity: "100GB",
      sites: "25",
      email: "25",
      cpu: "x2",
      ram: "2GB",
      iops: "4000",
      processes: "20",
      priceNetto: 390,
    },
    {
      name: "Ultimate",
      capacity: "50GB",
      sites: "100",
      email: "100",
      cpu: "x4",
      ram: "4GB",
      iops: "6000",
      processes: "40",
      priceNetto: 690,
    },
  ];

  const vpsData = [
    {
      name: "AMD1",
      cpu: "2x 2.5GHz",
      ram: "4GB",
      capacity: "40GB NVMe",
      transfer: "20TB 1Gbs",
      priceNetto: 34,
    },
    {
      name: "AMD2",
      cpu: "4x 2.5GHz",
      ram: "8GB",
      capacity: "160GB NVMe",
      transfer: "20TB 1Gbs",
      priceNetto: 90,
    },
    {
      name: "AMD3",
      cpu: "8x 2.5GHz",
      ram: "16GB",
      capacity: "240GB NVMe",
      transfer: "20TB 1Gbs",
      priceNetto: 199,
    },
    {
      name: "AMD4",
      cpu: "16x 2.5GHz",
      ram: "32GB",
      capacity: "360GB NVMe",
      transfer: "20TB 1Gbs",
      priceNetto: 355,
    },
  ];

  const domainsData = [
    {
      name: ".PL",
      registration: 14.99,
      renewal: 75.0,
      transfer: "Darmowy",
      quarantine: "Darmowe",
    },
    {
      name: ".COM.PL",
      registration: 14.99,
      renewal: 75.0,
      transfer: "Darmowy",
      quarantine: "Darmowe",
    },
    {
      name: ".COM",
      registration: 49.5,
      renewal: 75.0,
      transfer: 75.0,
      quarantine: 99.0,
    },
    {
      name: ".EU",
      registration: 9.9,
      renewal: 49.0,
      transfer: 49.0,
      quarantine: 49.99,
    },
    {
      name: ".NET",
      registration: 59.9,
      renewal: 75.0,
      transfer: 75.0,
      quarantine: 75.0,
    },
    {
      name: ".TOP",
      registration: 59.9,
      renewal: 75.0,
      transfer: 75.0,
      quarantine: 75.0,
    },
    {
      name: ".BIZ",
      registration: 49.9,
      renewal: 99.9,
      transfer: 99.0,
      quarantine: 99.0,
    },
  ];

  const sslData = [
    {
      name: "StandardSSL",
      validation: "Walidacja domenowa DV",
      security: "Zabezpiecza stronę z www i bez",
      time: "Do 5 minut",
      warranty: "10 000 USD",
      priceNetto: 75,
    },
    {
      name: "Multi Domain SSL",
      validation: "Walidacja domenowa DV",
      security: "Chroni 3 domeny",
      time: "Do 5 minut",
      warranty: "10 000 USD",
      priceNetto: 199,
    },
    {
      name: "WildcardSSL",
      validation: "Walidacja domenowa DV",
      security: "Chroni domene oraz wszystkie subdomeny",
      time: "Do 5 minut",
      warranty: "10 000 USD",
      priceNetto: 449,
    },
  ];

  return (
    <main className={styles.container}>
      {/* HERO */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Przewidywalne koszty usługi, za każdym razem.
          </h1>
          <p className={styles.subtitle}>
            Miej wydatki pod kontrolą! Stała opłata która nie zaskoczy Cię
            rachunkiem na koniec miesiąca.
          </p>
        </div>

        <div
          className={styles.toggleWrapper}
          onClick={() => setIsBrutto(!isBrutto)}
        >
          <span
            className={`${styles.toggleLabel} ${!isBrutto ? styles.toggleLabelActive : ""}`}
          >
            Netto
          </span>
          <div
            className={`${styles.toggle} ${isBrutto ? styles.toggleOn : ""}`}
          >
            <div className={styles.toggleKnob} />
          </div>
          <span
            className={`${styles.toggleLabel} ${isBrutto ? styles.toggleLabelActive : ""}`}
          >
            Brutto
          </span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className={styles.mainContent}>
        {/* SIDEBAR */}
        <nav className={styles.sidebar}>
          {[
            { id: "hosting", label: "Hosting WWW" },
            { id: "vps", label: "Cloud VPS" },
            { id: "domeny", label: "Domeny internetowe" },
            { id: "ssl", label: "Certyfikaty SSL" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`${styles.sidebarLink} ${activeSection === id ? styles.sidebarLinkActive : ""}`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* SECTIONS */}
        <div className={styles.sections}>
          {/* HOSTING WWW */}
          <section id="hosting" className={styles.section}>
            <h2 className={styles.sectionTitle}>Hosting WWW</h2>
            <p className={styles.sectionDesc}>
              Idealny hosting WWW dla WordPress. Narzędzia stworzone przez
              deweloperów dla deweloperów z pierwiastkiem intuicyjnego podejścia
              w projektowaniu. Dzięki temu użytkowanie panelu i funkcji
              dedykowanych WordPress’owi nigdy nie było tak łatwe.
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Pakiet</th>
                    <th>Pojemność</th>
                    <th>Witryny</th>
                    <th>E-mail</th>
                    <th>CPU</th>
                    <th>RAM</th>
                    <th>IOPS</th>
                    <th>Procesy</th>
                    <th>Cena/rok*</th>
                  </tr>
                </thead>
                <tbody>
                  {hostingData.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tableName}>{row.name}</td>
                      <td>{row.capacity}</td>
                      <td>{row.sites}</td>
                      <td>{row.email}</td>
                      <td>{row.cpu}</td>
                      <td>{row.ram}</td>
                      <td>{row.iops}</td>
                      <td>{row.processes}</td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.priceNetto, isBrutto)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* CLOUD VPS */}
          <section id="vps" className={styles.section}>
            <h2 className={styles.sectionTitle}>Cloud VPS</h2>
            <p className={styles.sectionDesc}>
              Środowisko testowe? A może pojedyncza aplikacja? Kontenery VPS z
              niskim czasem reakcji i wysoką dostępnością są dla Ciebie! Super
              szybkie dyski oraz najnowsze procesory pracują dla Ciebie w każdej
              sekundzie dnia, bez zbędnych przerw.
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Pakiet</th>
                    <th>CPU</th>
                    <th>RAM</th>
                    <th>Pojemność</th>
                    <th>Transfer</th>
                    <th>Cena/msc*</th>
                  </tr>
                </thead>
                <tbody>
                  {vpsData.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tableName}>{row.name}</td>
                      <td>{row.cpu}</td>
                      <td>{row.ram}</td>
                      <td>{row.capacity}</td>
                      <td>{row.transfer}</td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.priceNetto, isBrutto)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* DOMENY */}
          <section id="domeny" className={styles.section}>
            <h2 className={styles.sectionTitle}>Domeny internetowe</h2>
            <p className={styles.sectionDesc}>
              Zapoznaj się z naszym przejrzystym i konkurencyjnym cennikiem
              domen. Oferujemy szeroki wybór rozszerzeń w atrakcyjnych cenach –
              zarówno na rejestrację nowych domen, jak i ich odnowienie czy
              transfer. Niezależnie od tego, czy szukasz domeny globalnej,
              lokalnej, czy tematycznej, znajdziesz u nas ofertę dopasowaną do
              swoich potrzeb. Sprawdź szczegóły i zarejestruj swoją wymarzoną
              domenę już dziś!
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Domena</th>
                    <th>Rejestracja</th>
                    <th>Odnowienie</th>
                    <th>Transfer</th>
                    <th>Wyjęcie z kwarantanny</th>
                  </tr>
                </thead>
                <tbody>
                  {domainsData.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tableName}>{row.name}</td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.registration, isBrutto)}
                      </td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.renewal, isBrutto)}
                      </td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.transfer, isBrutto)}
                      </td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.quarantine, isBrutto)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SSL */}
          <section id="ssl" className={styles.section}>
            <h2 className={styles.sectionTitle}>Certyfikaty SSL</h2>
            <p className={styles.sectionDesc}>
              Najnowsze zastosowania certyfikatów SSL wykraczają zdecydowanie
              poza samą sferę szyfrowanej komunikacji. Aktualnie nowoczesne
              zastosowania tej technologii pozwalają przyśpieszyć stronę,
              polepszyć jej widoczność w wynikach wyszukiwania Google,
              potwierdzić to, że ta strona jest oryginalną witryną jaką chcemy
              odwiedzić czy nawet może nam pomóc spełniać wymagania stawiane
              przez RODO.
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Pakiet</th>
                    <th>Rodzaj walidacji</th>
                    <th>Zabezpieczenie</th>
                    <th>Czas wydania</th>
                    <th>Gwarancja</th>
                    <th>Cena/rok*</th>
                  </tr>
                </thead>
                <tbody>
                  {sslData.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tableName}>{row.name}</td>
                      <td>{row.validation}</td>
                      <td>{row.security}</td>
                      <td>{row.time}</td>
                      <td>{row.warranty}</td>
                      <td className={styles.tablePrice}>
                        {formatPrice(row.priceNetto, isBrutto)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
