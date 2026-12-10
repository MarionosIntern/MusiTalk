import { Link } from "react-router-dom";
import LikeButton from "./LikeButton.jsx";

export default function SongCard({ song, liked, onLikeChange }) {
  return (
    <li className="tile">
      <Link className="art" to={`/song/${song.spotifyId}`} aria-hidden="true" tabIndex={-1}>
        {song.imageUrl && <img src={song.imageUrl} alt="" loading="lazy" />}
      </Link>
      <h3><Link to={`/song/${song.spotifyId}`}>{song.title}</Link></h3>
      <p>{song.artists}</p>
      <LikeButton songId={song.spotifyId} liked={liked} onChange={onLikeChange} />
    </li>
  );
}
