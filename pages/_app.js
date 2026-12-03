import { useState } from "react";
import Layout from "@/components/Layout";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  // Lifted state: shared by the Navbar badge, Home page, and Watchlist page
  const [watchlist, setWatchlist] = useState([]);

  const addShow = (show) => {
    setWatchlist((prev) =>
      prev.some((s) => s.id === show.id)
        ? prev
        : [...prev, { ...show, status: "Plan to Watch" }]
    );
  };

  const removeShow = (id) => {
    setWatchlist((prev) => prev.filter((s) => s.id !== id));
  };

  const updateStatus = (id, status) => {
    setWatchlist((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  return (
    <Layout watchlistCount={watchlist.length}>
      <Component
        {...pageProps}
        watchlist={watchlist}
        addShow={addShow}
        removeShow={removeShow}
        updateStatus={updateStatus}
      />
    </Layout>
  );
}