import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import styles from "./PageTitle.module.css";

export default function PageTitle({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.titleRow}>
            <Link href="/" className={styles.backLink}>
                <FaArrowLeft aria-hidden="true" />
                <span>Voltar</span>
            </Link>
            <h1>{children}</h1>
        </div>
    );
}
