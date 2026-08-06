import Link from "next/link";
import Image from "next/image";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "ToRzeszów.pl",
      description:
        "Zoptymalizowana wydajność i stabilność dla głównego portalu regionalnego. Migracja na chmurę dla systemu WordPress bez przerw w dostępie.",
      tags: ["WordPress", "LiteSpeed"],
      link: "/cs-torzeszowpl",
      image: "/img/torzeszow.webp",
    },
    {
      id: 2,
      title: "BeveCup",
      description:
        "Niezawodna, skalowalna infrastruktura chmurowa dla systemu kaucyjnego POS obsługującego największe festiwale i Juwenalia.",
      tags: ["Cloud Native", "HA Cluster", "POS"],
      link: "/cs-bevecup",
      image: "/img/bevecup.webp",
    },
  ];

  return (
    <section id="portfolio" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Case Studies</h2>
          <p className={styles.subtitle}>
            Zobacz wybrane projekty, w których wydajność łączy się ze
            stabilnością.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.project}>
              <div className={styles.preview}>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1440}
                  height={900}
                  className={styles.previewImage}
                />
              </div>
              <div className={styles.content}>
                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>
                <Link href={project.link} className={styles.link}>
                  Zobacz Case Study
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
