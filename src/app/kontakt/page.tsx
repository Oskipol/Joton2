"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "./page.module.css";

export default function KontaktPage() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      setErrorMessage("Wszystkie pola są wymagane.");
      setStatus("error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      setErrorMessage("Podaj poprawny adres email.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        const resData = await response.json();
        setErrorMessage(
          resData.error || "Wystąpił błąd podczas wysyłania wiadomości.",
        );
        setStatus("error");
      }
    } catch (error) {
      setErrorMessage("Błąd połączenia. Spróbuj ponownie później.");
      setStatus("error");
    }
  };

  return (
    <main>
      <section className={styles.container}>
        <h1 className={styles.title}>Skontaktuj się z nami</h1>

        <div className={styles.grid}>
          {/* LEWA KOLUMNA */}
          <div className={styles.infoColumn}>
            <div className={styles.infoCard}>
              <p className={`${styles.infoText} ${styles.infoTextLast}`}>
                Jeżeli jesteś już naszym klientem i potrzebujesz wsparcia,
                sprawdź nasze poradniki. Jeżeli potrzebujesz innego rodzaju
                wsparcia, skorzystaj z systemu zgłoszeń, dostępnego w panelu
                klienta. W ten sposób otrzymasz wsparcie w najszybszy możliwy
                sposób. Aktualny stan pracy serwerów znajdziesz na:
              </p>

              <div className={styles.iframeWrapper}>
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
            <div className={styles.infoCard}>
              <address className={styles.addressBlock}>
                <strong>DevView Sp. z o.o.</strong>
                <br />
                plac Wolności 13/2
                <br />
                35-073 Rzeszów
                <br />
                woj. podkarpackie
                <br />
                NIP: PL8133871904 <br />
                <a href="tel:729847757">tel: 729 847 757</a>
                <br />
                <a href="mailto:support@joton.io">support@joton.io</a>
                <br />
              </address>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div className={styles.formColumn}>
            <h2 className={styles.formTitle}>Wyślij wiadomość</h2>

            {status === "success" && (
              <div className={`${styles.statusMessage} ${styles.success}`}>
                Dziękujemy! Twoja wiadomość została wysłana pomyślnie.
              </div>
            )}

            {status === "error" && (
              <div className={`${styles.statusMessage} ${styles.error}`}>
                {errorMessage}
              </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="name">
                  Imię i Nazwisko
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={styles.input}
                  placeholder="Jan Kowalski"
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={styles.input}
                  placeholder="jan@example.com"
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="message">
                  Wiadomość
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={styles.textarea}
                  placeholder="W czym możemy pomóc?"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Wysyłanie..." : "Wyślij wiadomość"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
