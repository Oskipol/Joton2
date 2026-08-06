"use client";

import styles from './Contact.module.css';

export default function Contact() {
    return (
        <section id="contact" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Let's work together.</h2>
                <p className={styles.description}>
                    Ready to start your next project? Tell us about your idea and we will get back to you within 24 hours.
                </p>

                <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                    <div className={styles.row}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label} htmlFor="name">Name</label>
                            <input type="text" id="name" className={styles.input} placeholder="John Doe" />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label} htmlFor="email">Email</label>
                            <input type="email" id="email" className={styles.input} placeholder="john@example.com" />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label} htmlFor="message">Message</label>
                        <textarea id="message" className={styles.textarea} placeholder="Tell us about your project..."></textarea>
                    </div>

                    <button type="submit" className={styles.submitButton}>
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}
