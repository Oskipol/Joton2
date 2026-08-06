import { headers } from 'next/headers';
import type { Metadata } from 'next';
import IpDisplay from './IpDisplay';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Mój adres IP',
    description: 'Sprawdź swój publiczny adres IP. Przydatne przy debugowaniu połączeń, konfiguracji firewalla i diagnostyce sieci.',
};

export default async function IpPage() {
    const headersList = await headers();
    const forwarded = headersList.get('x-forwarded-for');
    const realIp = headersList.get('x-real-ip');
    const ip = forwarded?.split(',')[0].trim() ?? realIp ?? 'Nieznany';

    return (
        <main className={styles.main}>
            <div className={styles.container}>

                <div className={styles.hero}>
                    <p className={styles.label}>Twój publiczny adres IP</p>
                    <IpDisplay ip={ip} />
                    <p className={styles.hint}>Kliknij adres aby skopiować do schowka</p>
                </div>

                <div className={styles.infoGrid}>
                    <div className={styles.infoCard}>
                        <h2 className={styles.infoTitle}>Co to jest adres IP?</h2>
                        <p className={styles.infoText}>
                            IP (Internet Protocol) to unikalny numer identyfikujący urządzenie w sieci — podobnie jak adres pocztowy dla budynku. Każde połączenie z internetem odbywa się z konkretnego adresu IP przydzielonego przez dostawcę internetu (ISP).
                        </p>
                        <p className={styles.infoText}>
                            Istnieją dwie wersje: <strong>IPv4</strong> (np. 192.168.1.1) — cztery liczby oddzielone kropkami, oraz <strong>IPv6</strong> (np. 2001:db8::1) — nowszy standard obsługujący znacznie więcej adresów.
                        </p>
                    </div>

                    <div className={styles.infoCard}>
                        <h2 className={styles.infoTitle}>Co widzisz na tej stronie?</h2>
                        <p className={styles.infoText}>
                            Wyświetlony adres to <strong>publiczny IP</strong> z którego aktualnie łączysz się z internetem. To adres widziany przez serwery — nie adres Twojej karty sieciowej ani routera w sieci lokalnej.
                        </p>
                        <p className={styles.infoText}>
                            Jeśli korzystasz z VPN lub proxy, zobaczysz adres serwera VPN, a nie adres swojego dostawcy internetu.
                        </p>
                    </div>

                    <div className={styles.infoCard}>
                        <h2 className={styles.infoTitle}>Do czego przyda się ten adres?</h2>
                        <ul className={styles.infoList}>
                            <li>Whitelisting IP w firewallu lub panelu hostingu</li>
                            <li>Zgłaszanie problemu z połączeniem do supportu</li>
                            <li>Weryfikacja czy VPN działa poprawnie</li>
                            <li>Konfiguracja reguł dostępu SSH</li>
                            <li>Diagnostyka blokad geograficznych</li>
                        </ul>
                    </div>

                    <div className={styles.infoCard}>
                        <h2 className={styles.infoTitle}>Czy adres IP jest stały?</h2>
                        <p className={styles.infoText}>
                            Zazwyczaj nie. Większość dostawców internetu przydziela <strong>dynamiczne IP</strong> — zmienia się przy restarcie routera lub co pewien czas. Stały (statyczny) adres IP to usługa płatna u operatora.
                        </p>
                        <p className={styles.infoText}>
                            Na serwerach Joton każdy VPS otrzymuje stały publiczny adres IPv4.
                        </p>
                    </div>
                </div>

            </div>
        </main>
    );
}
