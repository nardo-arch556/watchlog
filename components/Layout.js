import Navbar from "./Navbar";
import Footer from "./Footer";
import styles from "./Layout.module.css";

export default function Layout({ children, watchlistCount }) {
  return (
    <div className={styles.wrapper}>
      <Navbar watchlistCount={watchlistCount} />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}