'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { Coins, RefreshCw, Tag, BarChart2, Users, Image, ChevronDown, ArrowRight, Handshake } from 'lucide-react';

const stats = [
    { value: '20%', label: 'prowizji od każdej faktury netto' },
    { value: '60 dni', label: 'ważność linku afiliacyjnego' },
    { value: '72h', label: 'czas naliczenia prowizji' },
];

const features = [
    {
        id: 'lifetime',
        title: 'Prowizja przy każdym odnowieniu',
        description: 'Prowizja nie jest jednorazowa. Naliczana jest przy każdym odnowieniu abonamentu polecanego klienta, przez cały czas korzystania z usług Joton.',
        icon: <RefreshCw size={26} />,
        color: '#f5a623',
        bgColor: 'rgba(245, 166, 35, 0.1)',
    },
    {
        id: 'kody',
        title: 'Własne kody rabatowe',
        description: 'Tworzysz kody rabatowe sam i ustalasz ich wartość. Liczba kodów jest nieograniczona. Kod zachęca do zakupu i przypisuje transakcję do Twojego konta.',
        icon: <Tag size={26} />,
        color: '#69BAFD',
        bgColor: 'rgba(105, 186, 253, 0.1)',
    },
    {
        id: 'wyplata',
        title: 'Wypłata lub usługi Joton',
        description: 'Zebrane prowizje możesz wypłacić przelewem albo przeznaczyć na opłacenie własnych usług w Joton. Próg wypłaty i szczegóły widoczne w panelu po aktywacji.',
        icon: <Coins size={26} />,
        color: '#27c93f',
        bgColor: 'rgba(39, 201, 63, 0.1)',
    },
    {
        id: 'statystyki',
        title: 'Panel z pełnymi statystykami',
        description: 'Kliknięcia linku, rejestracje, opłacone zamówienia, naliczone prowizje — wszystko widoczne w panelu klienta. Stan konta bez kontaktu z supportem.',
        icon: <BarChart2 size={26} />,
        color: '#7360FB',
        bgColor: 'rgba(115, 96, 251, 0.1)',
    },
];

const steps = [
    {
        number: '01',
        title: 'Aktywuj program',
        desc: 'Zaloguj się do panelu Joton i przejdź do zakładki Afilianci. Jeśli masz już konto, nowa rejestracja nie jest potrzebna.',
    },
    {
        number: '02',
        title: 'Poleć Joton',
        desc: 'Wygeneruj link afiliacyjny lub stwórz własny kod rabatowy. Link zapisuje ciasteczko na 60 dni — każde opłacone zamówienie w tym czasie trafia na Twoje konto.',
    },
    {
        number: '03',
        title: 'Odbieraj prowizję',
        desc: 'Prowizja pojawia się automatycznie do 72h od opłacenia zamówienia. Wypłacasz przelewem lub przeznaczasz na usługi Joton.',
    },
];

const faqItems = [
    {
        q: 'Jakie usługi mogę polecać?',
        a: 'Wszystkie konta hostingu współdzielonego w joton.io. Inne produkty nie są aktualnie objęte programem.',
    },
    {
        q: 'Jak długo działa link afiliacyjny?',
        a: '60 dni od kliknięcia. Każde zamówienie opłacone w tym czasie zostaje przypisane do Twojego konta.',
    },
    {
        q: 'Czy odnowienia abonamentu dają prowizję?',
        a: 'Tak, przy każdym odnowieniu, przez cały czas korzystania klienta z usług Joton.',
    },
    {
        q: 'Kiedy pojawia się prowizja na koncie?',
        a: 'Do 72 godzin od opłacenia zamówienia. Warunek: użycie kodu rabatowego albo wcześniejsze otwarcie linku afiliacyjnego w przeglądarce.',
    },
    {
        q: 'Czy widzę statystyki?',
        a: 'Tak. Kliknięcia, rejestracje, zamówienia i prowizje — wszystko w panelu klienta.',
    },
];

function FaqItem({ q, a }: { q: string; a: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`${styles.faqItem} ${open ? styles.faqItemOpen : ''}`}>
            <button className={styles.faqBtn} onClick={() => setOpen(!open)} aria-expanded={open}>
                <span>{q}</span>
                <ChevronDown size={18} className={`${styles.faqChevron} ${open ? styles.faqChevronOpen : ''}`} />
            </button>
            <div className={styles.faqBody}>
                <div className={styles.faqBodyInner}>
                    <p className={styles.faqAnswer}>{a}</p>
                </div>
            </div>
        </div>
    );
}

export default function ProgramPartnerski() {
    return (
        <main className={styles.main}>

            {/* HERO */}
            <section className={styles.hero}>
                <span className={styles.heroLabel}>
                    <Handshake size={16} />
                    Program partnerski
                </span>
                <h1 className={styles.heroTitle}>
                    Polecasz Joton,<br />
                    <span>zarabiasz 20%</span>
                </h1>
                <p className={styles.heroText}>
                    Za każdą opłaconą fakturę polecanego klienta dostajesz 20% kwoty netto.
                    Nie jednorazowo — przy każdym odnowieniu, przez cały czas korzystania z usług.
                    Migrację i obsługę techniczną nowego klienta robi Joton.
                </p>
                <div className={styles.heroCta}>
                    <a href="https://login.joton.io/" target="_blank" rel="noopener noreferrer" className={styles.ctaPrimary}>
                        Aktywuj program
                        <ArrowRight size={16} />
                    </a>
                    <Link href="/kontakt" className={styles.ctaSecondary}>
                        Zapytaj o agencję
                    </Link>
                </div>
            </section>

            {/* STATS */}
            <section className={styles.statsSection}>
                <div className={styles.statsRow}>
                    {stats.map((s) => (
                        <div key={s.value} className={styles.statCard}>
                            <div className={styles.statValue}>{s.value}</div>
                            <div className={styles.statLabel}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Jak to działa</h2>
                    <p className={styles.sectionDesc}>Trzy kroki od rejestracji do pierwszej prowizji.</p>
                </div>
                <div className={styles.stepsRow}>
                    {steps.map((step, i) => (
                        <div key={step.number} className={styles.stepCard}>
                            <div className={styles.stepNumber}>{step.number}</div>
                            <h3 className={styles.stepTitle}>{step.title}</h3>
                            <p className={styles.stepDesc}>{step.desc}</p>
                            {i < steps.length - 1 && <div className={styles.stepArrow}><ArrowRight size={20} /></div>}
                        </div>
                    ))}
                </div>
            </section>

            {/* FEATURES */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Co daje program</h2>
                </div>
                <div className={styles.grid}>
                    {features.map((f) => (
                        <div
                            key={f.id}
                            className={styles.card}
                            style={{
                                '--card-color': f.color,
                                '--icon-color': f.color,
                                '--icon-bg': f.bgColor,
                            } as React.CSSProperties}
                        >
                            <div className={styles.iconWrapper}>{f.icon}</div>
                            <h3 className={styles.cardTitle}>{f.title}</h3>
                            <p className={styles.cardText}>{f.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* AGENCJE + BANERY */}
            <section className={styles.section}>
                <div className={styles.supportRow}>
                    <div className={styles.supportCard}>
                        <div className={styles.supportIcon} style={{ background: 'rgba(115, 96, 251, 0.1)' }}>
                            <Users size={28} color="#7360FB" />
                        </div>
                        <h3 className={styles.supportTitle}>Agencje i webmasterzy</h3>
                        <p className={styles.supportText}>
                            Jeśli zawodowo tworzysz strony lub prowadzisz agencję,
                            skontaktuj się z obsługą w sprawie indywidualnych warunków.
                            Warunki dla agencji różnią się od standardowego programu.
                        </p>
                        <Link href="/kontakt" className={styles.supportLink}>
                            Zapytaj o warunki <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className={styles.supportCard}>
                        <div className={styles.supportIcon} style={{ background: 'rgba(105, 186, 253, 0.1)' }}>
                            <Image size={28} color="#69BAFD" />
                        </div>
                        <h3 className={styles.supportTitle}>Banery reklamowe</h3>
                        <p className={styles.supportText}>
                            Jeśli potrzebujesz grafiki do bloga lub strony,
                            Joton przygotuje dedykowane banery z linkiem afiliacyjnym.
                            Gotowa grafika jest łatwiejsza do osadzenia niż link tekstowy.
                        </p>
                        <Link href="/kontakt" className={styles.supportLink}>
                            Zamów banery <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Często zadawane pytania</h2>
                </div>
                <div className={styles.faqList}>
                    {faqItems.map((item) => (
                        <FaqItem key={item.q} q={item.q} a={item.a} />
                    ))}
                </div>
            </section>

        </main>
    );
}
