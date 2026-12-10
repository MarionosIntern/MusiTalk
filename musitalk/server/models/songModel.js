import { query } from "../db.js";

const COLS = `spotify_id AS "spotifyId", title, artists, album,
              image_url AS "imageUrl", spotify_url AS "spotifyUrl"`;

export async function findSong(id) {
  const { rows } = await query(
    `SELECT ${COLS} FROM songs WHERE spotify_id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function upsertSong(s) {
  await query(
    `INSERT INTO songs (spotify_id, title, artists, album, image_url, spotify_url)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (spotify_id) DO NOTHING`,
    [s.spotifyId, s.title, s.artists, s.album, s.imageUrl, s.spotifyUrl],
  );
}
