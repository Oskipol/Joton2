"use client";

import styles from './page.module.css';
import { PenTool, ShieldCheck, GitBranch, Layers, Terminal, ArrowRight } from 'lucide-react';

const features = [
    {
        id: 'iac',
        title: 'Infrastructure as Code',
        description: 'Cała infrastruktura opisana w plikach Terraform wersjonowanych w git. Wdrożenie środowiska to jedno polecenie terraform apply. Odtworzenie po awarii — minuty, nie godziny. Każda zmiana jest widoczna, przypisana do osoby i odwracalna.',
        icon: <Terminal size={28} />,
        color: '#7360FB',
        bgColor: 'rgba(115, 96, 251, 0.1)'
    },
    {
        id: 'srodowiska',
        title: 'Dev, staging, produkcja',
        description: 'Trzy oddzielne, izolowane środowiska z identyczną konfiguracją. Środowisko dev uruchamiane i wyłączane na żądanie — nie generuje kosztów gdy nikt nie pracuje. Staging wychwyci błędy PHP.ini, zależności systemowe i konfiguracje cache przed deployem na produkcję.',
        icon: <Layers size={28} />,
        color: '#69BAFD',
        bgColor: 'rgba(105, 186, 253, 0.1)'
    },
    {
        id: 'cicd',
        title: 'CI/CD i automatyczne wdrożenia',
        description: 'Integracja z GitHub Actions lub GitLab CI. Schemat: pull request → testy automatyczne → deploy na staging → deploy na produkcję. Rollback do poprzedniej wersji zajmuje minutę: deploy poprzedniego tagu z git.',
        icon: <GitBranch size={28} />,
        color: '#27c93f',
        bgColor: 'rgba(39, 201, 63, 0.1)'
    },
    {
        id: 'bezpieczenstwo',
        title: 'Bezpieczeństwo i IAM',
        description: 'Każdy komponent ma odrębne poświadczenia z minimalnym zakresem uprawnień (least privilege). Reguły firewall definiowane w Terraform — zmiana to commit w repozytorium, nie kliknięcie w panelu. Sekrety w HashiCorp Vault lub natywnych mechanizmach UpCloud/Hetzner.',
        icon: <ShieldCheck size={28} />,
        color: '#ff5b4f',
        bgColor: 'rgba(255, 91, 79, 0.1)'
    }
];

const terraformExample = `resource "upcloud_server" "app" {
  hostname = "app-prod-01"
  zone     = "pl-waw1"
  plan     = "2xCPU-4GB"

  template {
    storage = "Ubuntu Server 22.04 LTS"
    size    = 50
  }

  network_interface {
    type = "public"
  }

  network_interface {
    type    = "private"
    network = upcloud_network.private.id
  }
}`;

const archItems = [
    {
        title: 'Load balancer',
        desc: 'Przyjmuje ruch zewnętrzny i rozdziela między serwery aplikacyjne. Health checks automatycznie wyłączają z puli serwer, który przestał odpowiadać.',
        color: '#69BAFD'
    },
    {
        title: 'Warstwa aplikacyjna',
        desc: '2 lub więcej identycznych serwerów. Przy awarii jednego pozostałe przejmują ruch. Wdrożenia rolling — po jednym serwerze, bez restartu całości.',
        color: '#7360FB'
    },
    {
        title: 'Baza danych z repliką',
        desc: 'Główna instancja obsługuje zapisy, replika odczyty. Automatyczny failover w 30–60 sekund (UpCloud Managed Database PostgreSQL/MySQL).',
        color: '#27c93f'
    },
    {
        title: 'Prywatna sieć VLAN',
        desc: 'Komunikacja między komponentami przez prywatną sieć. Serwery aplikacyjne nie są dostępne z internetu bezpośrednio.',
        color: '#f5a623'
    },
    {
        title: 'Object Storage (S3)',
        desc: 'Pliki statyczne, dokumenty, backupy przechowywane oddzielnie od serwerów. Zgodny z API S3 — aws-cli, rclone, wtyczki WordPress działają bez zmian.',
        color: '#ff5b4f'
    },
];

export default function ProjektowanieSrodowiskPage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <PenTool size={16} />
                    Architektura IT
                </span>
                <h1 className={styles.heroTitle}>Projektowanie <span>środowisk chmurowych</span></h1>
                <p className={styles.heroText}>
                    Infrastruktura IT opisana jako kod, wdrażana automatycznie, zarządzana zdalnie.
                    Joton projektuje i zarządza środowiskami na UpCloud i Hetzner Cloud —
                    z centrum danych w Warszawie, Frankfurcie i Helsinkach.
                    Od pojedynczego VPS do architektury wysokiej dostępności z load balancingiem i automatycznym failoverem.
                </p>
            </section>

            <section className={styles.section} style={{ paddingTop: '0' }}>
                <div className={styles.grid}>
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className={styles.card}
                            style={{
                                '--card-color': feature.color,
                                '--icon-color': feature.color,
                                '--icon-bg': feature.bgColor
                            } as React.CSSProperties}
                        >
                            <div className={styles.iconWrapper}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardText}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionLabel}>
                        <Terminal size={14} />
                        Infrastructure as Code
                    </span>
                    <h2 className={styles.sectionTitle}>Infrastruktura jako kod Terraform</h2>
                    <p className={styles.sectionDesc}>
                        Tradycyjne podejście: administrator ręcznie konfiguruje serwer przez SSH lub panel.
                        Każda zmiana jest trudna do powtórzenia. Odtworzenie środowiska po awarii trwa godziny lub dni.
                        IaC odwraca tę logikę.
                    </p>
                </div>
                <div className={styles.codeBlock}>
                    <div className={styles.codeHeader}>
                        <span className={styles.codeDot} style={{ background: '#ff5b4f' }} />
                        <span className={styles.codeDot} style={{ background: '#f5a623' }} />
                        <span className={styles.codeDot} style={{ background: '#27c93f' }} />
                        <span className={styles.codeFilename}>main.tf — serwer w Warszawie (pl-waw1)</span>
                    </div>
                    <pre className={styles.codePre}><code>{terraformExample}</code></pre>
                </div>
                <p className={styles.codeNote}>
                    Ten plik opisuje serwer 2 vCPU / 4 GB RAM w Warszawie z dyskiem 50 GB, podpiętym do sieci prywatnej.
                    To samo <code>terraform apply</code> tworzy środowisko dev, staging i produkcję — z gwarantowaną spójnością konfiguracji.
                </p>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionLabel}>
                        <Layers size={14} />
                        Architektura
                    </span>
                    <h2 className={styles.sectionTitle}>Typowe środowisko produkcyjne</h2>
                    <p className={styles.sectionDesc}>
                        Środowisko z wysoką dostępnością składa się z kilku warstw,
                        z których każda może być skalowana lub zastępowana niezależnie.
                    </p>
                </div>
                <div className={styles.archGrid}>
                    {archItems.map((item) => (
                        <div key={item.title} className={styles.archCard} style={{ '--arch-color': item.color } as React.CSSProperties}>
                            <div className={styles.archDot} style={{ background: item.color }} />
                            <h4 className={styles.archTitle}>{item.title}</h4>
                            <p className={styles.archDesc}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.twoCol}>
                    <div className={styles.twoColCard}>
                        <h3 className={styles.twoColTitle}>Kiedy pełna architektura chmurowa</h3>
                        <ul className={styles.checkList}>
                            <li><ArrowRight size={14} /> Aplikacja SaaS lub e-commerce z wymaganiem uptime 99,9%+</li>
                            <li><ArrowRight size={14} /> Zmienny ruch wymagający autoscalingu</li>
                            <li><ArrowRight size={14} /> Zespół programistów pracujących równolegle</li>
                            <li><ArrowRight size={14} /> Wymagania compliance: separacja danych, logi dostępu</li>
                        </ul>
                    </div>
                    <div className={styles.twoColCard}>
                        <h3 className={styles.twoColTitle}>Rachunek ekonomiczny</h3>
                        <p className={styles.twoColText}>
                            E-commerce z obrotem 100 tys. PLN miesięcznie traci przy godzinnej awarii
                            ok. <strong>140 PLN przychodu</strong> (równomierny rozkład ruchu 24/7).
                        </p>
                        <p className={styles.twoColText}>
                            Koszt środowiska HA na UpCloud: <strong>400–800 PLN miesięcznie</strong>.
                            Różnica w dostępności między prostym VPS a HA cluster
                            to statystycznie kilka do kilkudziesięciu godzin przestoju rocznie.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
