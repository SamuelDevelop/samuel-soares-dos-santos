'use client'

import { useState } from "react";
import { useRevealOnView } from "@/components/useRevealOnView";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdCheck, MdContentCopy, MdEmail, MdOpenInNew } from "react-icons/md";
import styles from "./ContactMethods.module.css";

const email = "ssoaresdossantos088@gmail.com";

export default function ContactMethods() {
    const { ref, isVisible } = useRevealOnView({ threshold: 0.1, rootMargin: "0px 0px 0px 0px" });
    const [copyStatus, setCopyStatus] = useState("");

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            setCopyStatus("E-mail copiado");
        } catch {
            setCopyStatus("Não foi possível copiar o e-mail");
        }
    }

    return (
        <section
            className={`${styles.contactSection} ${isVisible ? styles.visible : styles.hidden}`}
            ref={ref}
            aria-label="Formas de contato"
        >
            <div className={styles.contactGrid}>
                <a
                    className={styles.contactCard}
                    href="https://github.com/SamuelDevelop"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaGithub className={styles.cardIcon} aria-hidden="true" />
                    <span className={styles.cardTitle}>GitHub</span>
                    <span className={styles.cardDetail}>github.com/SamuelDevelop</span>
                    <MdOpenInNew className={styles.openIcon} aria-hidden="true" />
                </a>

                <a
                    className={styles.contactCard}
                    href="https://www.linkedin.com/in/samuel-soares-dos-santos/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaLinkedin className={styles.cardIcon} aria-hidden="true" />
                    <span className={styles.cardTitle}>LinkedIn</span>
                    <span className={styles.cardDetail}>Samuel Soares dos Santos</span>
                    <MdOpenInNew className={styles.openIcon} aria-hidden="true" />
                </a>

                <div className={`${styles.contactCard} ${styles.unavailableCard}`} aria-label="Instagram: link em breve">
                    <FaInstagram className={styles.cardIcon} aria-hidden="true" />
                    <span className={styles.cardTitle}>Instagram</span>
                    <span className={styles.cardDetail}>Link em breve</span>
                </div>

                <div className={`${styles.contactCard} ${styles.emailCard}`}>
                    <MdEmail className={styles.cardIcon} aria-hidden="true" />
                    <span className={styles.cardTitle}>E-mail</span>
                    <span className={styles.cardDetail}>{email}</span>
                    <div className={styles.emailActions}>
                        <button type="button" onClick={copyEmail}>
                            {copyStatus === "E-mail copiado" ? <MdCheck aria-hidden="true" /> : <MdContentCopy aria-hidden="true" />}
                            Copiar
                        </button>
                        <a href={`mailto:${email}`}>
                            <MdOpenInNew aria-hidden="true" />
                            Enviar e-mail
                        </a>
                    </div>
                    <span className={styles.copyStatus} aria-live="polite">{copyStatus}</span>
                </div>
            </div>
        </section>
    );
}
