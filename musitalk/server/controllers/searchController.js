import { ApiError } from "../utils/http.js";
import { searchTracks } from "../spotify.js";

export async function search(req, res) {
  const q = String(req.query.q ?? "").trim();
  if (!q) throw new ApiError(400, "Enter a song or artist to search for");
  if (q.length > 100) throw new ApiError(400, "Search is too long");
  res.json({ results: await searchTracks(q) });
}
