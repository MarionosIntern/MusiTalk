import { query } from "../db.js";

const COLS = `r.id, r.song_id AS "songId", r.user_id AS "userId", u.username,
              r.rating, r.comment, r.created_at AS "createdAt", r.updated_at AS "updatedAt"`;

export async function listBySong(songId) {
  const { rows } = await query(
    `SELECT ${COLS} FROM reviews r JOIN users u ON u.id = r.user_id
     WHERE r.song_id = $1 ORDER BY r.created_at DESC`,
    [songId],
  );
  return rows;
}

export async function statsForSong(songId) {
  const { rows } = await query(
    `SELECT COUNT(*)::int AS count, ROUND(AVG(rating), 1)::float AS average
     FROM reviews WHERE song_id = $1`,
    [songId],
  );
  return rows[0];
}

export async function findById(id) {
  const { rows } = await query(
    `SELECT id, user_id AS "userId" FROM reviews WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function createReview({ userId, songId, rating, comment }) {
  const { rows } = await query(
    `INSERT INTO reviews (user_id, song_id, rating, comment)
     VALUES ($1, $2, $3, $4) RETURNING id`,
    [userId, songId, rating, comment],
  );
  return getOne(rows[0].id);
}

export async function updateReview(id, { rating, comment }) {
  await query(
    `UPDATE reviews SET rating = $2, comment = $3, updated_at = now() WHERE id = $1`,
    [id, rating, comment],
  );
  return getOne(id);
}

export async function deleteReview(id) {
  await query(`DELETE FROM reviews WHERE id = $1`, [id]);
}

async function getOne(id) {
  const { rows } = await query(
    `SELECT ${COLS} FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.id = $1`,
    [id],
  );
  return rows[0];
}
