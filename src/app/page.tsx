import Link from "next/link";
import Hero from "./components/Hero";
import WordPressHosting from "./components/WordPressHosting";
import InteractiveFeatures from "./components/InteractiveFeatures";
import HostingMoreFeatures from "./components/HostingMoreFeatures";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import SharedFeatures from "./components/SharedFeatures";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import styles from "./page.module.css";
import pageStyles from "./page.contact.module.css";
import HostingText from "./components/HostingText";
export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      <Services />
      <InteractiveFeatures />
      <Portfolio />
      <Pricing />
      <SharedFeatures />
      <HostingMoreFeatures />
      <Testimonials />
      <WordPressHosting />
      <HostingText />

      <section className={pageStyles.ctaSection}>
        <div className={pageStyles.ctaInner}>
          <h2 className={pageStyles.ctaTitle}>
            Wszystko, czego potrzebujesz, jest tutaj.
          </h2>
          <p className={pageStyles.ctaText}>
            W Joton oferujemy szeroką gamę rozwiązań cloud hosting dla każdego
            przedsiębiorstwa. Nie wiesz, co będzie dla Ciebie najlepsze, albo
            czegoś nie ma w ofercie? Napisz do nas — stworzymy rozwiązanie
            specjalnie dla Ciebie.
          </p>
          <Link href="/kontakt" className={pageStyles.ctaButton}>
            Skontaktuj się z nami
          </Link>
        </div>
      </section>
    </main>
  );
}
