import Head from "next/head";
import { useState } from "react";
import styles from "@/styles/Page.module.css";

const faqs = [
  {
    q: "What is WatchLog?",
    a: "WatchLog is a simple place to keep track of the TV shows and anime you are watching, have finished, or plan to watch.",
  },
  {
    q: "What can I do on the site?",
    a: "Browse shows, add them to your watchlist, and set a status for each one: Watching, Completed, or Plan to Watch.",
  },
  {
    q: "What is coming next?",
    a: "Future updates will add real show search, show detail pages, episode tracking, ratings, and saving your list between visits.",
  },
];

export default function About() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <Head>
        <title>WatchLog | About</title>
      </Head>

      <h1 className={styles.heading}>About WatchLog</h1>
      <p className={styles.subheading}>
        A CPAN144 group project built with Next.js and React.
      </p>

      {faqs.map((item, i) => (
        <div key={item.q} className={styles.accordionItem}>
          <button
            className={styles.accordionButton}
            onClick={() => toggle(i)}
            aria-expanded={openIndex === i}
          >
            {item.q}
            <span>{openIndex === i ? "−" : "+"}</span>
          </button>
          {openIndex === i && <p className={styles.accordionBody}>{item.a}</p>}
        </div>
      ))}
    </>
  );
}