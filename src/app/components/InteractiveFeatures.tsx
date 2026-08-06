"use client";

import { useState } from "react";
import styles from "./InteractiveFeatures.module.css";

const features = [
  {
    id: "1",
    title: "Skomplikowane projekty lub wysoki ruch",
    text: "Sklep z tysiącami produktów czy aplikacja obsługująca setki równoczesnych użytkowników mają inne potrzeby niż zwykła wizytówka. Oferujemy zarówno większe zasoby na hostingu współdzielonym, jak i serwery dedykowane wyłącznie twojej aplikacji. Po krótkiej rozmowie o wymaganiach dobierzemy odpowiednie rozwiązanie.",
  },
  {
    id: "2",
    title: "Bezpieczeństwo bez kompromisów",
    text: "Na hostingu współdzielonym każda strona działa w izolowanym środowisku, bez dostępu do plików innych klientów. Codzienne kopie zapasowe, certyfikaty SSL przez Let's Encrypt i logowanie jednorazowe oparte na tokenach autoryzacyjnych są dostępne bez dopłat, niezależnie od wybranego planu.",
  },
  {
    id: "3",
    title: "Koszty i czas pod kontrolą",
    text: "Wielkie korporacje podnoszą ceny co roku? A panel zarządzania sprawia więcej problemów niż strona sama w sobie? U nas ceny nie zmieniają się bez ostrzeżenia i nie ma ukrytych opłat. Hosting WordPress bywa droższy od podstawowych pakietów, to fakt. Ale godzina pracy administratora to koszt, który szybko przekracza różnicę w abonamencie. Jeśli strona działa bez niespodzianek, ta kalkulacja przemawia sama za siebie.",
  },
  {
    id: "4",
    title: "Łatwe wejście na rynek",
    text: "Nie musisz znać się na wszystkim. Jeśli potrzebujesz kogoś, kto postawi środowisko, skonfiguruje serwer i zajmie się wdrożeniem, to dobrze trafiłeś. Jeśli jednak wolisz działać samodzielnie, panel zarządzania jest na tyle czytelny, że nie trzeba zaglądać do dokumentacji przy każdej operacji. Rozsiądź się wygodnie w swoim centrum dowodzenia.",
  },
  {
    id: "5",
    title: "Dla mniejszych projektów",
    text: "Blog, wizytówka firmy, portfolio - te projekty nie potrzebują drogich rozwiązań. Nasze najtańsze plany zawierają wszystko, co potrzebne do uruchomienia strony, bez konieczności dokupowania dodatków. Panel obsługi jest taki sam jak na droższych planach, więc jeśli projekt urośnie, nie trzeba się uczyć od nowa.",
  },
];

export default function InteractiveFeatures() {
  const [activeId, setActiveId] = useState(features[0].id);
  const activeFeature = features.find((f) => f.id === activeId);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* LEFT COLUMN - Title & Tabs */}
        <div className={styles.leftCol}>
          <h2 className={styles.mainTitle}>Poznaj nas bliżej</h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "18px",
              lineHeight: "1.6",
              marginBottom: "24px",
            }}
          >
            Kilka konkretnych przypadków, kiedy Joton może Ci pomóc
          </p>

          <div className={styles.tabs}>
            {features.map((feature) => (
              <button
                key={feature.id}
                className={`${styles.tab} ${activeId === feature.id ? styles.activeTab : ""}`}
                onClick={() => setActiveId(feature.id)}
              >
                <span className={styles.tabTitle}>{feature.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - Dynamic Content */}
        <div className={styles.rightCol}>
          <div className={styles.contentBox}>
            <h4>{activeFeature?.title}</h4>
            <p className={styles.contentText}>{activeFeature?.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
