import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../components/api.js";
import SongCard from "../components/SongCard.jsx";

export default function LikedPage() {
  const navigate = useNavigate();
  const [songs, setSongs] = useState(null);

  useEffect(() => {
    api("/api/likes")
      .then((d) => setSongs(d.songs))
      .catch((err) => err.status === 401 && navigate("/login"));
  }, [navigate]);

  return (
    <>
      <header className="page-head">
        <div>
          <p className="eyebrow">Your collection</p>
          <h1>Liked songs</h1>
        </div>
        {songs && (
          <span className="count">
            {songs.length} {songs.length === 1 ? "song" : "songs"}
          </span>
        )}
      </header>

      {songs === null && <p className="empty">Loading…</p>}
      {songs?.length === 0 && (
        <p className="empty">
          You haven’t liked anything yet. <Link to="/">Search for a song</Link>{" "}
          and tap Like.
        </p>
      )}
      {songs?.length > 0 && (
        <ul className="grid">
          {songs.map((s) => (
            <SongCard
              key={s.spotifyId}
              song={s}
              liked
              onLikeChange={() =>
                setSongs((prev) =>
                  prev.filter((x) => x.spotifyId !== s.spotifyId)
                )
              }
            />
          ))}
        </ul>
      )}
    </>
  );
}