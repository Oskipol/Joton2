"use client";

import { useState } from "react";
import styles from "./Pricing.module.css";

function formatPrice(netto: number, brutto: boolean): string {
  const value = brutto ? Math.round(netto * 1.23 * 10) / 10 : netto;
  return value.toFixed(2).replace(".", ",");
}

function DigitWheel({ digit, position }: { digit: string; position: number }) {
  if (!/\d/.test(digit)) {
    return <span className={styles.staticChar}>{digit}</span>;
  }
  const n = parseInt(digit);
  const delay = position * 40;
  return (
    <span className={styles.digitWheel}>
      <span
        className={styles.digitColumn}
        style={{
          transform: `translateY(-${n}em)`,
          transitionDelay: `${delay}ms`,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <span key={d} className={styles.digitChar}>
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function AnimatedPrice({ price }: { price: string }) {
  return (
    <span className={styles.animatedPrice}>
      {price.split("").map((char, i) => (
        <DigitWheel key={i} digit={char} position={i} />
      ))}
    </span>
  );
}

const tiers = [
  {
    name: "Micro",
    description: "Dla prostych stron, wizytówek",
    priceNetto: 50,
    href: "https://login.joton.io/?cmd=cart&action=add&id=18",
    features: [
      { text: "Pojemność: 5GB", included: true },
      { text: "Strony WWW: 1", included: true },
      { text: "Skrzynki email: 1", included: true },
      { text: "Backup na żądanie", included: false },
      { text: "CPU: 1x", included: true },
      { text: "RAM: 1GB", included: true },
      { text: "IOPS: 2000", included: true },
      { text: "Limit procesów: 10", included: true },
      { text: "Funkcja staging", included: true },
    ],
    buttonText: "Wybierz Micro",
    highlighted: false,
  },
  {
    name: "Mini",
    description: "Dla większych projektów",
    priceNetto: 180,
    href: "https://login.joton.io/?cmd=cart&action=add&id=22",
    features: [
      { text: "Pojemność: 50GB", included: true },
      { text: "Strony WWW: 10", included: true },
      { text: "Skrzynki email: bez limitu", included: true },
      { text: "Backup na żądanie", included: false },
      { text: "CPU: 1x", included: true },
      { text: "RAM: 1GB", included: true },
      { text: "IOPS: 2000", included: true },
      { text: "Limit procesów: 20", included: true },
      { text: "Funkcja staging", included: true },
    ],
    buttonText: "Wybierz Mini",
    highlighted: false,
  },
  {
    name: "Maxi",
    description: "Sporo możliwości, niska cena",
    priceNetto: 390,
    href: "https://login.joton.io/?cmd=cart&action=add&id=23",
    features: [
      { text: "Pojemność: 100GB", included: true },
      { text: "Strony WWW: bez limitu", included: true },
      { text: "Skrzynki email: bez limitu", included: true },
      { text: "Backup na żądanie", included: true },
      { text: "CPU: 2x", included: true },
      { text: "RAM: 2GB", included: true },
      { text: "IOPS: 4000", included: true },
      { text: "Limit procesów: 20", included: true },
      { text: "Funkcja staging", included: true },
    ],
    buttonText: "Wybierz Maxi",
    highlighted: true,
  },
  {
    name: "Ultimate",
    description: "Dla największych portali, wybór agencji",
    priceNetto: 690,
    href: "https://login.joton.io/?cmd=cart&action=add&id=24",
    features: [
      { text: "Pojemność: 150GB", included: true },
      { text: "Strony WWW: bez limitu", included: true },
      { text: "Skrzynki email: bez limitu", included: true },
      { text: "Backup na żądanie", included: true },
      { text: "CPU: 4x", included: true },
      { text: "RAM: 4GB", included: true },
      { text: "IOPS: 6000", included: true },
      { text: "Limit procesów: 40", included: true },
      { text: "Funkcja staging", included: true },
    ],
    buttonText: "Wybierz Ultimate",
    highlighted: false,
  },
];

export default function Pricing() {
  const [isBrutto, setIsBrutto] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Hosting w Joton to wsparcie. Nie tylko techniczne.
          </h2>
          <p className={styles.subtitle}>
            Z kodem rabatowym &quot;START&quot; uzyskasz 20% rabatu na pierwszą
            fakturę. 30 dni bezpłatnych testów. Darmowa migracja strony.
          </p>
          <div
            className={styles.toggleWrapper}
            onClick={() => setIsBrutto(!isBrutto)}
          >
            <span
              className={`${styles.toggleLabel} ${!isBrutto ? styles.toggleLabelActive : ""}`}
            >
              netto
            </span>
            <div
              className={`${styles.toggle} ${isBrutto ? styles.toggleOn : ""}`}
            >
              <div className={styles.toggleKnob} />
            </div>
            <span
              className={`${styles.toggleLabel} ${isBrutto ? styles.toggleLabelActive : ""}`}
            >
              brutto
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {tiers.map((tier) => {
            const price = formatPrice(tier.priceNetto, isBrutto);
            return (
              <div
                key={tier.name}
                className={`${styles.card} ${tier.highlighted ? styles.highlighted : ""}`}
              >
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{tier.name}</h3>
                  <p className={styles.cardDesc}>{tier.description}</p>
                </div>

                <div className={styles.priceContainer}>
                  <AnimatedPrice price={price} />
                  <div className={styles.priceRight}>
                    <span className={styles.currency}>PLN</span>
                    <span className={styles.period}>/ rok</span>
                  </div>
                </div>

                <ul className={styles.featuresList}>
                  {tier.features.map((feature, i) => (
                    <li
                      key={i}
                      className={`${styles.featureItem} ${!feature.included ? styles.featureDisabled : ""}`}
                    >
                      {feature.included ? (
                        <svg
                          className={styles.checkIcon}
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M20 6L9 17L4 12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg
                          className={styles.crossIcon}
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M18 6L6 18M6 6l12 12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                      {feature.text}
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.href}
                  className={`${styles.button} ${tier.highlighted ? styles.buttonHighlighted : ""}`}
                >
                  {tier.buttonText}
                </a>

                <p className={styles.footerText}>
                  30 dni bezpłatnych testów. Darmowa migracja strony.
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
