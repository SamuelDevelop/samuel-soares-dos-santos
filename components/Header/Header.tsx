'use client'

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaGlobeAmericas, FaPhoneAlt, FaUserAlt } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import imagem from "../../assets/images/selfImage.jpg";
import { useTheme } from "../Theme/ThemeProvider";
import styles from "./Header.module.css";

export default function Header() {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const [hasScrolled, setHasScrolled] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        const updateScroll = () => setHasScrolled(window.scrollY > 0);
        updateScroll();
        window.addEventListener("scroll", updateScroll, { passive: true });
        return () => window.removeEventListener("scroll", updateScroll);
    }, []);

    const isVisible = !isHome || hasScrolled;

    return (
        <>
            <header className={`${styles.header} ${isVisible ? styles.visible : styles.hidden}`}>
                <Link href="/stories" className={styles.identity} aria-label="Abrir stories">
                    <Image src={imagem} alt="Samuel Soares" className={styles.avatar} />
                    <span className={styles.name}>Samuel Soares</span>
                </Link>

                <div className={styles.spacer} aria-hidden="true" />

                <nav className={styles.actions} aria-label="Navegação principal">
                    <Link href="/sobre" className={styles.navLink} aria-label="Perfil" title="Perfil">
                        <FaUserAlt />
                    </Link>
                    <Link href="/curriculo" className={styles.navLink} aria-label="Currículo" title="Currículo">
                        <IoDocumentText />
                    </Link>
                    <Link href="/contato" className={styles.navLink} aria-label="Contato" title="Contato">
                        <FaPhoneAlt />
                    </Link>

                    <div className={styles.themeToggle} role="group" aria-label="Tema do site">
                        <button
                            type="button"
                            className={theme === "light" ? styles.selectedTheme : ""}
                            onClick={() => setTheme("light")}
                            aria-label="Ativar tema claro"
                            aria-pressed={theme === "light"}
                            title="Claro"
                        >
                            <MdLightMode />
                        </button>
                        <button
                            type="button"
                            className={theme === "dark" ? styles.selectedTheme : ""}
                            onClick={() => setTheme("dark")}
                            aria-label="Ativar tema escuro"
                            aria-pressed={theme === "dark"}
                            title="Escuro"
                        >
                            <MdDarkMode />
                        </button>
                    </div>

                    <button type="button" className={styles.languageButton} aria-label="Idioma" title="Idioma">
                        <FaGlobeAmericas />
                    </button>
                </nav>
            </header>
            {!isHome && <div className={styles.headerSpacer} aria-hidden="true" />}
        </>
    );
}
