import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} WatchLog · CPAN144 Group Project</p>
    </footer>
  );
}