'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqData = [
    { 
        question: 'Czy na hostingu działają też inne strony niż WordPress?', 
        answer: (
            <>
                Oczywiście, jeżeli twoja strona działa w oparciu o technologie takie jak HTML/CSS/PHP to na pewno będzie działać na naszym hostingu. <br /><br />
                W wkrótce będziemy rozbudowywać obsługiwane technologię. Jeżeli nie jesteś pewny czy dana aplikacja zadziała, napisz do nas zgłoszenie. Sprawdzimy to i damy znać.
            </>
        ) 
    },
    { 
        question: 'Ile trwa przeniesienie strony?', 
        answer: 'Przeniesienie strony od innego operatora zależy od kilku czynników. Głównie z nich to rozmiar strony, czy dostępne narzędzia u aktualnego dostawcy. Zazwyczaj nie zajmuje to więcej niż 1-2 godziny dla prostych stron oraz nawet kilka godzin dla rozbudowanych witryn. Pamiętaj, że zawsze dochodzi czas na zmienię DNS - zazwyczaj do 24 godzin.' 
    },
    { 
        question: 'Czy robicie kopie zapasowe moich danych?', 
        answer: (
            <>
                Tak! Wszystkie dane backupowane są nie rzadziej niż 24 godziny, backupy te są trzymane 30 dni. Wszystkie kopie bezpieczeństwa możesz odzyskać w swoim panelu administratora.<br /><br />
                Konta hostingowe Maxi oraz Ultimate posiadają również opcję ręcznego tworzenia backupu, który nie wlicza się w twoją przestrzeń konta hostingowego.
            </>
        ) 
    },
    { 
        question: 'Gdzie znajdują się wasze serwery?', 
        answer: 'Wszystkie serwery, które obsługują hosting współdzielony, działają w Polsce. Nasze maszyny ulokowane są w centrum danych we Wrocławskim centrum danych Korbank S.A, oraz w Gdańsku centrum danych IQ.pl.' 
    },
    { 
        question: 'Jakie wersje PHP działają na hostingu?', 
        answer: (
            <>
                Na naszym hostingu oferujemy szeroki zakres wersji PHP do wyboru, od 5.6 do najnowszej 8.5.<br /><br />
                Pamiętaj, aby używać najwyższej możliwej wersji PHP. Zapewni to najlepszą wydajność i bezpieczeństwo twojej witryny. Przestarzałe wersje PHP mogą prowadzić do narażenia aplikacji na ataki hakerskie i utratę danych.
            </>
        ) 
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.section}>
            <h2 className={styles.title}>Często zadawane pytania</h2>
            
            <div className={styles.accordion}>
                {faqData.map((item, index) => {
                    const isOpen = openIndex === index;
                    
                    return (
                        <div key={index} className={styles.item}>
                            <button 
                                className={styles.header}
                                onClick={() => toggleItem(index)}
                                aria-expanded={isOpen}
                            >
                                {item.question}
                                <svg 
                                    className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24" 
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            
                            <div className={`${styles.content} ${isOpen ? styles.contentOpen : ''}`}>
                                <div className={styles.contentInner}>
                                    <p className={styles.answer}>
                                        {item.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
