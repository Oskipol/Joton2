"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, MessageSquare, Coffee, CheckCircle } from "lucide-react";
import styles from "./ProcessTimeline.module.css";

const steps = [
  {
    id: 1,
    label: "Zamówienie",
    title: "Zamów wybrany hosting",
    description:
      "Wybierz pakiet dopasowany do Twoich potrzeb lub zapytaj co będzie lepsze",
    color: "#7CDBFD",
    icon: ShoppingCart,
  },
  {
    id: 2,
    label: "Zgłoszenie",
    title: "Napisz ticket w panelu",
    description: "Z poziomu panelu napisz informację co mamy przenieść",
    color: "#69BAFD",
    icon: MessageSquare,
  },
  {
    id: 3,
    label: "Zrelaksuj się",
    title: "Zaczekaj na wiadomość",
    description:
      "Nasi administratorzy bezpiecznie przeniosą Twoją stronę. Ty w tym czasie możesz się zrelaksować.",
    color: "#4F8BFB",
    icon: Coffee,
  },
  {
    id: 4,
    label: "Sprawdź",
    title: "Sprawdź i testuj",
    description:
      "Gdy skończymy, dostaniesz od nas informację. Sprawdź i testuj jak działa Twoja strona na nowym hostingu!",
    color: "#7360FB",
    icon: CheckCircle,
  },
];

export default function ProcessTimeline() {
  const [progress, setProgress] = useState(0); // 0 to 100
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 0.1; // approx 16s total cycle
      });
    }, 16);

    return () => clearInterval(timer);
  }, [isPaused]);

  const activeIndex = Math.min(
    steps.length - 1,
    Math.floor(progress / (100 / steps.length)),
  );

  const handleStepClick = (index: number) => {
    setProgress(index * (100 / steps.length));
  };

  const activeStepData = steps[activeIndex];

  const stepProgress = (progress % (100 / steps.length)) / (100 / steps.length);
  const nodeSpacing = 100 / (steps.length - 1);

  let lineWidth = activeIndex * nodeSpacing;
  if (activeIndex < steps.length - 1) {
    lineWidth += stepProgress * nodeSpacing;
  }

  return (
    <section id="migracja" className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Proces przeniesienia strony</h2>
        <p className={styles.description}>
          Transparentny workflow z naszymi administratorami. Ty zachowujesz
          pełną kontrolę, my robimy resztę.
        </p>
      </div>

      <div
        className={styles.timelineWrapper}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className={styles.timeline}>
          <div className={styles.lineBg}></div>
          <div
            className={styles.lineProgress}
            style={{ width: `${lineWidth}%` }}
          ></div>

          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index <= activeIndex;
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className={styles.nodeWrapper}
                onClick={() => handleStepClick(index)}
                style={
                  {
                    "--node-color": step.color,
                    "--node-color-alpha": `${step.color}40`,
                  } as React.CSSProperties
                }
              >
                <div
                  className={`${styles.node} ${isActive ? styles.nodeActive : ""} ${isCompleted && !isActive ? styles.nodeCompleted : ""}`}
                >
                  <Icon
                    className={`${styles.icon} ${isCompleted ? styles.iconActive : ""}`}
                    size={24}
                  />
                </div>
                <span
                  className={`${styles.nodeLabel} ${isActive ? styles.labelActive : ""}`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        <div
          className={styles.card}
          style={{
            borderColor: `${activeStepData.color}40`,
            boxShadow: `0 8px 32px ${activeStepData.color}15`,
          }}
        >
          <div
            className={styles.cardIconWrapper}
            style={{ backgroundColor: `${activeStepData.color}20` }}
          >
            <activeStepData.icon size={32} color={activeStepData.color} />
          </div>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>{activeStepData.title}</h3>
            <p className={styles.cardDescription}>
              {activeStepData.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
