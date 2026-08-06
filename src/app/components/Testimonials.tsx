import Image from "next/image";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Jestem w 100% zadowolony ze współpracy. Dzięki wsparciu i przeniesieniu mojej aplikacji znacząco obniżałem koszty i nie muszę się martwić wsparciem w obsłudze.",
      author: "Bartek",
      company: "Elegalo",
      image: "/img/elegalo.webp",
    },
    {
      text: "Dzięki współpracy z Joton możemy zając się tym, co ważne dla naszego środowiska fitnesowego. Polecam ich usługi i nieocenione wsparcie w zakresie hostingu.",
      author: "Wojtek",
      company: "CrossFit Rzeszów 2.0",
      image: "/img/cf20.webp",
    },
    {
      text: "Bardzo dobra firma,super współpraca. Bardzo szybko pracowinicy potrafią przenieść stronę z innego hosta. Doradzają i prowadzą za rękę aby usługa była kompletna. Polecam tą firmę w 100%.",
      author: "Tomasz",
      company: "TV Bazylianka",
      image: "/img/tvb.webp",
    },
    {
      text: "Możemy polecić z czystym sumieniem hosting w tej firmie. Dzięki profesjonalnej obsłudze nie martwimy się o utrzymanie strony internetowej.",
      author: "Tomasz",
      company: "eurolex24",
      image: "/avatar_tomasz2.png",
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>TESTIMONIAL</span>
          <h2 className={styles.title}>Opinie naszych klientów</h2>
          <p className={styles.subtitle}>
            Zobacz, co mówią o nas osoby, które zaufały naszym rozwiązaniom i
            wsparciu.
          </p>
        </div>

        <div className={styles.carouselContainer}>
          <div className={styles.carouselTrack}>
            {[...testimonials, ...testimonials].map((t, index) => (
              <div key={index} className={styles.card}>
                <div className={styles.quoteIcon}>
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <div className={styles.cardContent}>
                  <div className={styles.textContent}>
                    <p className={styles.text}>"{t.text}"</p>
                    <div className={styles.authorInfo}>
                      <h4 className={styles.author}>{t.author}</h4>
                      <p className={styles.company}>{t.company}</p>
                    </div>
                  </div>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={t.image}
                      alt={t.author}
                      width={120}
                      height={120}
                      className={styles.image}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
