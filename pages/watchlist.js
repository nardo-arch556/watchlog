import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import ShowCard from "@/components/ShowCard";
import styles from "@/styles/Page.module.css";

const filters = ["All", "Watching", "Completed", "Plan to Watch"];

export default function Watchlist({ watchlist, removeShow, updateStatus }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const visible =
    activeFilter === "All"
      ? watchlist
      : watchlist.filter((s) => s.status === activeFilter);

  return (
    <>
      <Head>
        <title>WatchLog | My Watchlist</title>
      </Head>

      <h1 className={styles.heading}>My Watchlist</h1>
      <p className={styles.subheading}>
        {watchlist.length} show{watchlist.length === 1 ? "" : "s"} on your list
      </p>

      <div className={styles.toolbar}>
        {filters.map((f) => (
          <button
            key={f}
            className={`${styles.filterButton} ${
              activeFilter === f ? styles.active : ""
            }`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className={styles.empty}>
          Nothing here yet. <Link href="/">Browse shows</Link> to add some.
        </p>
      ) : (
        <section className={styles.grid}>
          {visible.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              status={show.status}
              onRemove={removeShow}
              onStatusChange={updateStatus}
            />
          ))}
        </section>
      )}
    </>
  );
}