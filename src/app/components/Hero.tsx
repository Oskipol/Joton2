import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background} />

      <div className={styles.container}>
        <div className={styles.topSectionWrapper}>
          <div className={styles.topSection}>
            <div className={styles.leftContent}>
              <h1 className={styles.title}>
                <span className={styles.titleGradient}>Hosting WordPress</span>
                <br /> nie tylko dla programistów
              </h1>
            </div>

            <div className={styles.rightContent}>
              <Image
                src="/img/jlogowebp.webp"
                alt="Joton"
                width={500}
                height={350}
                className={styles.heroLogo}
                priority
              />
              <div className={styles.actions}>
                <Link href="#pricing" className={styles.primaryButton}>
                  Testuj bezpłatnie
                </Link>
                <Link href="/hosting-www" className={styles.secondaryButton}>
                  Zobacz wszystkie funkcje
                </Link>
              </div>
              <p className={styles.actionCaption}>
                Testuj bezpłatnie przez 30 dni · Migracja w cenie.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.mockupWrapper}>
          <div className={styles.mockupHeader}>
            <div className={styles.dots}>
              <span
                className={styles.dot}
                style={{ background: "#ff5f56" }}
              ></span>
              <span
                className={styles.dot}
                style={{ background: "#ffbd2e" }}
              ></span>
              <span
                className={styles.dot}
                style={{ background: "#27c93f" }}
              ></span>
            </div>
            <div className={styles.urlBar}>admin.joton.io</div>
          </div>
          <div className={styles.mockupContent}>
            <video
              className={styles.mockupVideo}
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/videos/hero1.webm" type="video/webm" />
              <source src="/videos/hero1.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
