import { useParams } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { api } from "../components/api.js";
import LikeButton from "/components/LikeButton.jsx";
import ReviewSection from "../components/ReviewSection.jsx";
import { Stars } from "../components/Stars.jsx";

export default function SongPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setData(await api(`/api/songs/${id}`));
    } catch (err) {
      setError(err.message);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!data) return <p className="empty">Loading…</p>;

  const { song, stats, reviews, liked, viewerId } = data;
  return (
    <>
      <div className="song">
        <div className="art">{song.imageUrl && <img src={song.imageUrl} alt={`Album art for ${song.album ?? song.title}`} />}</div>
        <div>
          <h1>{song.title}</h1>
          <p className="meta">{song.artists}{song.album && ` — ${song.album}`}</p>
          <p className="avg">
            {stats.count > 0 ? (
              <>
                <strong>{stats.average}</strong>
                <span><Stars value={stats.average} /><br />{stats.count} {stats.count === 1 ? "review" : "reviews"}</span>
              </>
            ) : (
              <span>No ratings yet</span>
            )}
          </p>
          <div className="actions">
            <LikeButton songId={song.spotifyId} liked={liked} onChange={(on) => setData({ ...data, liked: on })} />
            {song.spotifyUrl && <a className="btn" href={song.spotifyUrl} target="_blank" rel="noreferrer">Open in Spotify</a>}
          </div>
        </div>
      </div>
      <ReviewSection songId={song.spotifyId} reviews={reviews} viewerId={viewerId} onChange={load} />
    </>
  );
}
