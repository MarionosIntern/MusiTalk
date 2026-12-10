import { useEffect, useState } from "react";
import { api } from "../components/api.js";
import SongCard from "../components/SongCard.jsx";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState(null);
  const [likedIds, setLikedIds] = useState(new Set());
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Know which results are already liked (ignored when logged out).
  useEffect(() => {
    api("/api/likes")
      .then((d) => setLikedIds(new Set(d.songs.map((s) => s.spotifyId))))
      .catch(() => {});
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const d = await api(`/api/search?q=${encodeURIComponent(q)}`);
      setResults(d.results);
    } catch (err) {
      setError(err.message);
      setResults(null);
    } finally {
      setLoading(false);
    }
  }

  function setLiked(id, on) {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return (
    <>
      <header className="page-head">
        <div>
          <p className="eyebrow">Discover</p>
          <h1>What are you listening to?</h1>
        </div>
        {results && <span className="count">{results.length} results</span>}
      </header>
      <p className="lede">
        Find a song, give it a rating, and see what other listeners have to say.
      </p>

      <form className="searchbar" onSubmit={onSubmit} role="search">
        <label className="sr-only" htmlFor="q">
          Song or artist
        </label>
        <input
          id="q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Song or artist"
          autoComplete="off"
        />
        <button className="btn primary" disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      <p className="error" role="alert">
        {error}
      </p>

      {results && results.length === 0 && (
        <p className="empty">No songs matched “{q}”. Try a different spelling.</p>
      )}
      {results && results.length > 0 && (
        <ul className="grid" aria-label="Search results">
          {results.map((s) => (
            <SongCard
              key={s.spotifyId}
              song={s}
              liked={likedIds.has(s.spotifyId)}
              onLikeChange={(on) => setLiked(s.spotifyId, on)}
            />
          ))}
        </ul>
      )}
    </>
  );
}