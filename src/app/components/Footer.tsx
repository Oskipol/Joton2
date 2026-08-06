import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <h3>Joton Cloud</h3>
          <p>
            Budujemy razem lepszy internet, kładąc nacisk na bezpieczeństwo w
            sieci. Wierzymy, że jakość zawsze będzie górować nad ilością. A
            dostarczając dobre usługi, dostarczymy wartość naszym klientom.
          </p>
          <div className={styles.statusWidget}>
            <iframe
              style={{ colorScheme: "normal" }}
              src="https://joton.betteruptime.com/badge?theme=dark"
              width="250"
              height="30"
              frameBorder="0"
              scrolling="no"
              title="System Status"
            ></iframe>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.column}>
            <h4>Ważne linki</h4>
            <ul>
              <li><a href="/pdf/regulamin.pdf" target="_blank" rel="noopener noreferrer">Regulamin</a></li>
              <li><a href="/pdf/polityka_prywatnosci.pdf" target="_blank" rel="noopener noreferrer">Polityka prywatności</a></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
              <li><Link href="/cennik">Cennik</Link></li>
              <li><a href="https://joton.io/docs/" target="_blank" rel="noopener noreferrer">Pomoc i poradniki</a></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Sprawdź też</h4>
            <ul>
              <li><Link href="/hosting-www">Hosting WWW</Link></li>
              <li><Link href="/co-to-jest-wordpress">Co to jest WordPress</Link></li>
              <li><Link href="/chmura-publiczna">Chmura publiczna</Link></li>
              <li><Link href="/cs-torzeszowpl">Success story: ToRzeszów</Link></li>
              <li><Link href="/cs-bevecup">Success story: BeveCup</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Technologia</h4>
            <ul>
              <li><Link href="/o-technologii">O technologii</Link></li>
              <li><Link href="/wordpress-toolkit">WordPress Toolkit</Link></li>
              <li><Link href="/hosting-internetowy">Hosting internetowy</Link></li>
              <li><Link href="/chmura-publiczna">Chmura publiczna</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Więcej</h4>
            <ul>
              <li><Link href="/o-nas">O firmie</Link></li>
              <li><Link href="/program-partnerski">Program partnerski</Link></li>
              <li><Link href="/certyfikat-ssl">Certyfikat SSL</Link></li>
              <li><Link href="/e-commerce-z-woocommerce">E-commerce z WooCommerce</Link></li>
              <li><Link href="/projektowanie-srodowisk-chmurowych">Projektowanie środowisk</Link></li>
              <li><Link href="/roznice-pomiedzy-serwerami-vps-a-typu-cloud">VPS vs Cloud</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy;2026 Szybki hosting serwerów VPS, www i WordPress. All rights reserved.</p>
        <div className={styles.socials}>
          <a href="https://www.facebook.com/JotonCloud/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://x.com/JotonCloud" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://www.linkedin.com/company/91502597" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
