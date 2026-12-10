import { ApiError } from "../utils/http.js";
import { getTrack } from "../spotify.js";
import * as songs from "../models/songModel.js";
import * as reviews from "../models/reviewModel.js";
import * as likes from "../models/likeModel.js";

export function assertSongId(id) {
  if (!/^[A-Za-z0-9]{10,30}$/.test(id ?? ""))
    throw new ApiError(400, "Invalid song id");
}

// Saves the song locally the first time someone likes or reviews it.
// Metadata always comes from Spotify, never from the client.
export async function ensureSong(id) {
  assertSongId(id);
  if (await songs.findSong(id)) return;
  await songs.upsertSong(await getTrack(id));
}

export async function getSong(req, res) {
  const id = req.params.id;
  assertSongId(id);

  let song;
  try {
    song = await getTrack(id);
  } catch (err) {
    song = await songs.findSong(id); // fall back to our saved copy if Spotify is unavailable
    if (!song) throw err;
  }

  const viewer = req.user;
  const [list, stats, liked] = await Promise.all([
    reviews.listBySong(id),
    reviews.statsForSong(id),
    viewer ? likes.isLiked(viewer.id, id) : false,
  ]);
  res.json({ song, stats, reviews: list, liked, viewerId: viewer?.id ?? null });
}
