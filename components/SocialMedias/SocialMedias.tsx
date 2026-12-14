import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import styles from "./SocialMedias.module.css"

function SocialMedias(){
    return (
        <nav className={styles.socialMedias} aria-label="Redes sociais">
            <a
                className={styles.media}
                href="https://github.com/SamuelDevelop"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Samuel Soares"
                title="GitHub"
            >
                <FaGithub />
            </a>
            <a
                className={styles.media}
                href="https://www.linkedin.com/in/samuel-soares-dos-santos/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Samuel Soares"
                title="LinkedIn"
            >
                <FaLinkedin />
            </a>
            <span className={styles.unavailableMedia} aria-label="Instagram: link indisponível" title="Instagram: link em breve">
                <FaInstagram />
            </span>
        </nav>
    )
}

export default SocialMedias;
