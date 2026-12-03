import Head from "next/head";
import { useState } from "react";
import ShowCard from "@/components/ShowCard";
import sampleShows from "@/data/sampleShows";
import styles from "@/styles/Page.module.css";

export default function Home({ watchlist, addShow }) {
  const [query, setQuery] = useState("");

  const filtered = sampleShows.filter((show) =>
    show.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>WatchLog | Home</title>
        <meta name="description" content="Track the TV shows and anime you watch." />
      </Head>

      <h1 className={styles.heading}>Discover Shows</h1>
      <p className={styles.subheading}>
        Find something to watch and add it to your list.
      </p>

      <div className={styles.toolbar}>
        <input
          className={styles.input}
          type="text"
          placeholder="Filter shows by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>No shows match “{query}”.</p>
      ) : (
        <section className={styles.grid}>
          {filtered.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              isAdded={watchlist.some((s) => s.id === show.id)}
              onAdd={addShow}
            />
          ))}
        </section>
      )}
    </>
  );
}