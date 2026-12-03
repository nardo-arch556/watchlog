import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/watchlist", label: "My Watchlist" },
  { href: "/about", label: "About" },
];

export default function Navbar({ watchlistCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <img src="/assets/logo.svg" alt="" width="32" height="32" />
          <span>WatchLog</span>
        </Link>

        <button
          className={styles.toggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={router.pathname === link.href ? styles.activeLink : ""}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                {link.href === "/watchlist" && watchlistCount > 0 && (
                  <span className={styles.badge}>{watchlistCount}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}