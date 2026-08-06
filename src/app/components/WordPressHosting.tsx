import Image from 'next/image';
import styles from './WordPressHosting.module.css';

export default function WordPressHosting() {
    return (
        <section className={styles.section}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <h2 className={styles.title}>Bezpieczny hosting to podstawa.</h2>
                    <p className={styles.text}>
                        Dzięki udostępnionym narzędziom zadbasz o swoje dane jak nigdzie indziej. Komercyjne certyfikaty SSL lub też Let's Encrypt, obie opcje są obsługiwane i możesz je skonfigurować według swoich potrzeb. Już nie musisz edytować kodu, aby włączyć SSL, instalowania dodatkowych pluginów również przechodzi do lamusa. Włącz HTTPS jednym kliknięciem z poziomu panelu. Uwierzytelnienia dwuskładnikowego do systemów logowania to ważny krok w celu zwiększenia bezpieczeństwa i ochrony poufności danych użytkowników. Skonfigurujesz go w każdym naszym panelu. U nas możesz zarządzać blokadami adresów IP, koniec z nieproszonymi gośćmi na stronach www. To właśnie czyni nasz hosting najlepszym wyborem jeżeli chodzi o miejsce do hostowania WordPress&apos;a.
                    </p>
                </div>
                <div className={styles.right}>
                    <Image
                        src="/img/img_3.webp"
                        alt="Bezpieczny hosting Joton"
                        width={1120}
                        height={851}
                        className={styles.image}
                    />
                </div>
            </div>
        </section>
    );
}
