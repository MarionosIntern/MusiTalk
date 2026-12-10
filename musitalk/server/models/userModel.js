import { query } from "../db.js";

export async function createUser({ username, email, passwordHash }) {
  const { rows } = await query(
    `INSERT INTO users (username, email, password_hash)
     VALUES ($1, $2, $3) RETURNING id, username, email`,
    [username, email, passwordHash]
  );
  return rows[0];
}

export async function findByLogin(identifier) {
  const { rows } = await query(
    `SELECT id, username, email, password_hash FROM users
     WHERE lower(username) = lower($1) OR email = lower($1)`,
    [identifier]
  );
  return rows[0] ?? null;
}
