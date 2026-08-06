import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
    title: 'Hosting WWW dla WordPress',
    description: 'Najlepszy hosting WordPress z LiteSpeed, Redis Cache i NVMe RAID-10. Dedykowane narzędzia: staging, WP-CLI, SSO, WP_DEBUG. 30 dni bezpłatnych testów.',
};
import Pricing from '../components/Pricing';
import SharedFeatures from '../components/SharedFeatures';
import SecuritySection from '../components/SecuritySection';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import ProcessTimeline from '../components/ProcessTimeline';
import styles from './page.module.css';

export default function HostingPage() {
    return (
        <main className={styles.main}>
            {/* HERO */}
            <section className={styles.hero}>
                <div className={styles.heroLeft}>
                    <h1 className={styles.heroTitle}>Najlepszy hosting dla WordPress ♥️</h1>
                    <div className={styles.heroActions}>
                        <Link href="#pricing" className={styles.primaryButton}>
                            Wypróbuj
                        </Link>
                        <Link href="#migracja" className={styles.secondaryButton}>
                            Przenieś stronę
                        </Link>
                    </div>
                    <p className={styles.actionCaption}>
                        Testuj bezpłatnie przez 30 dni · Migracja w cenie.
                    </p>
                </div>
                <div className={styles.heroRight}>
                    <Image
                        src="/img/hosting-www.webp"
                        alt="Panel hostingu WordPress w Joton"
                        width={1200}
                        height={783}
                        className={styles.heroImage}
                        priority
                    />
                </div>
            </section>

            <Features />
            <SecuritySection />

            {/* IMPORTED COMPONENTS */}
            <SharedFeatures />
            <Pricing />
            <ProcessTimeline />
            <Testimonials />
            <FAQ />
        </main>
    );
}
