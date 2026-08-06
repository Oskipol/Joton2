'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import styles from './Header.module.css';

const oHostinguItems = [
    { label: 'Toolkit', href: '/wordpress-toolkit' },
    { label: 'O technologii', href: '/o-technologii' },
    { label: 'Hosting www', href: '/hosting-internetowy' },
];

const oNasItems = [
    { label: 'O firmie', href: '/o-nas' },
    { label: 'Projektowanie środowisk chmurowych', href: '/projektowanie-srodowisk-chmurowych' },
    { label: 'Chmura publiczna', href: '/chmura-publiczna' },
    { label: 'E-commerce', href: '/e-commerce-z-woocommerce' },
];

function DropdownItem({ label, items }: { label: string; items: { label: string; href: string }[] }) {
    const [open, setOpen] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => setOpen(false), 120);
    };

    return (
        <div
            className={styles.navItem}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button className={`${styles.link} ${styles.dropdownTrigger} ${open ? styles.active : ''}`}>
                {label}
                <svg className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            {open && (
                <div className={styles.dropdown}>
                    {items.map((item) => (
                        <Link key={item.href} href={item.href} className={styles.dropdownLink} onClick={() => setOpen(false)}>
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

function MobileAccordion({ label, items, onNavigate }: { label: string; items: { label: string; href: string }[]; onNavigate: () => void }) {
    const [open, setOpen] = useState(false);

    return (
        <div className={styles.mobileAccordion}>
            <button
                className={styles.mobileAccordionTrigger}
                onClick={() => setOpen(!open)}
            >
                {label}
                <svg className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            {open && (
                <div className={styles.mobileAccordionItems}>
                    {items.map((item) => (
                        <Link key={item.href} href={item.href} className={styles.mobileSubLink} onClick={onNavigate}>
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const closeMenu = () => setMobileOpen(false);

    return (
        <>
            <header className={styles.header}>
                <Link href="/" className={styles.logo} onClick={closeMenu}>
                    <Image
                        src="/img/joton_napis.webp"
                        alt="Joton"
                        width={120}
                        height={30}
                        priority
                    />
                </Link>

                {/* Desktop nav */}
                <nav className={styles.nav}>
                    <Link href="/" className={styles.link}>Strona główna</Link>
                    <Link href="/hosting-www" className={styles.link}>Hosting www</Link>
                    <DropdownItem label="O hostingu" items={oHostinguItems} />
                    <DropdownItem label="O nas" items={oNasItems} />
                    <Link href="/cennik" className={styles.link}>Cennik</Link>
                    <Link href="/kontakt" className={styles.link}>Kontakt</Link>
                </nav>

                <div className={styles.headerRight}>
                    <a href="https://login.joton.io/" className={styles.ctaButton} target="_blank" rel="noopener noreferrer">
                        Zaloguj
                    </a>
                    <button
                        className={styles.hamburger}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? 'Zamknij menu' : 'Otwórz menu'}
                        aria-expanded={mobileOpen}
                    >
                        <span className={`${styles.bar} ${mobileOpen ? styles.barTop : ''}`} />
                        <span className={`${styles.bar} ${mobileOpen ? styles.barMid : ''}`} />
                        <span className={`${styles.bar} ${mobileOpen ? styles.barBot : ''}`} />
                    </button>
                </div>
            </header>

            {/* Mobile overlay */}
            <div className={`${styles.mobileOverlay} ${mobileOpen ? styles.mobileOverlayOpen : ''}`}>
                <nav className={styles.mobileNav}>
                    <Link href="/" className={styles.mobileLink} onClick={closeMenu}>Strona główna</Link>
                    <Link href="/hosting-www" className={styles.mobileLink} onClick={closeMenu}>Hosting www</Link>
                    <Link href="/cennik" className={styles.mobileLink} onClick={closeMenu}>Cennik</Link>
                    <div className={styles.mobileDivider} />
                    <MobileAccordion label="O hostingu" items={oHostinguItems} onNavigate={closeMenu} />
                    <MobileAccordion label="O nas" items={oNasItems} onNavigate={closeMenu} />
                    <div className={styles.mobileDivider} />
                    <Link href="/kontakt" className={styles.mobileLink} onClick={closeMenu}>Kontakt</Link>
                </nav>

                <div className={styles.mobileFooter}>
                    <a
                        href="https://login.joton.io/"
                        className={styles.mobileCtaButton}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                    >
                        Zaloguj się do panelu
                    </a>
                </div>
            </div>
        </>
    );
}
