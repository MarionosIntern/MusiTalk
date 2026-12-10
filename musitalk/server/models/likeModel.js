import { query } from "../db.js";

export async function listLikedSongs(userId) {
  const { rows } = await query(
    `SELECT s.spotify_id AS "spotifyId", s.title, s.artists, s.album,
            s.image_url AS "imageUrl", s.spotify_url AS "spotifyUrl"
     FROM liked_songs l JOIN songs s ON s.spotify_id = l.song_id
     WHERE l.user_id = $1 ORDER BY l.liked_at DESC`,
    [userId],
  );
  return rows;
}

export async function addLike(userId, songId) {
  await query(
    `INSERT INTO liked_songs (user_id, song_id) VALUES ($1, $2)
     ON CONFLICT DO NOTHING`,
    [userId, songId],
  );
}

export async function removeLike(userId, songId) {
  const { rowCount } = await query(
    `DELETE FROM liked_songs WHERE user_id = $1 AND song_id = $2`,
    [userId, songId],
  );
  return rowCount > 0;
}

export async function isLiked(userId, songId) {
  const { rowCount } = await query(
    `SELECT 1 FROM liked_songs WHERE user_id = $1 AND song_id = $2`,
    [userId, songId],
  );
  return rowCount > 0;
}
