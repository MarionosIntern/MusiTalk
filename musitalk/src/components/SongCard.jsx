import { Link } from "react-router-dom";
import LikeButton from "./LikeButton.jsx";

export default function SongCard({ song, liked, onLikeChange }) {
  const href = `/song/${song.spotifyId}`;

  return (
    <li className="card">
      <Link className="card-art" to={href} tabIndex={-1} aria-hidden="true">
        {song.imageUrl && <img src={song.imageUrl} alt="" loading="lazy" />}
      </Link>

      <div className="card-body">
        {song.album && <span className="tag">{song.album}</span>}
        <h3 className="card-title">
          <Link to={href}>{song.title}</Link>
        </h3>
        <p className="card-artist">{song.artists}</p>

        <div className="card-foot">
          <LikeButton
            songId={song.spotifyId}
            liked={liked}
            onChange={onLikeChange}
          />
          <Link className="card-link" to={href}>
            Reviews →
          </Link>
        </div>
      </div>
    </li>
  );
}