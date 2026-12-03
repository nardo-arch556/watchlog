import styles from "./ShowCard.module.css";

export default function ShowCard({
  show,
  isAdded,
  onAdd,
  onRemove,
  onStatusChange,
  status,
}) {
  return (
    <article className={styles.card}>
      <div className={styles.poster} aria-hidden="true">
        {show.title.charAt(0)}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{show.title}</h3>
        <p className={styles.meta}>
          {show.type} · {show.year} · {show.genre}
        </p>

        {/* Watchlist page: status dropdown + remove */}
        {status ? (
          <div className={styles.actions}>
            <select
              className={styles.select}
              value={status}
              onChange={(e) => onStatusChange(show.id, e.target.value)}
              aria-label={`Status for ${show.title}`}
            >
              <option>Watching</option>
              <option>Completed</option>
              <option>Plan to Watch</option>
            </select>
            <button className={styles.removeBtn} onClick={() => onRemove(show.id)}>
              Remove
            </button>
          </div>
        ) : (
          /* Home page: add button */
          <button
            className={styles.addBtn}
            onClick={() => onAdd(show)}
            disabled={isAdded}
          >
            {isAdded ? "✓ In Watchlist" : "+ Add to Watchlist"}
          </button>
        )}
      </div>
    </article>
  );
}