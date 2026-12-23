import styles from "./styles.module.css";

export const AboutSection = ({ children }) => {
    return(
        <div className={styles.container}>
            {children}
        </div>
    )
}
