import { ApiError } from "../utils/http.js";
import { assertSongId, ensureSong } from "./songController.js";
import * as likes from "../models/likeModel.js";

export async function list(req, res) {
  res.json({ songs: await likes.listLikedSongs(req.user.id) });
}

export async function add(req, res) {
  const songId = req.body?.songId;
  assertSongId(songId);
  await ensureSong(songId);
  await likes.addLike(req.user.id, songId);
  res.status(201).json({ liked: true });
}

export async function remove(req, res) {
  const removed = await likes.removeLike(req.user.id, req.params.songId);
  if (!removed) throw new ApiError(404, "That song is not in your liked songs");
  res.json({ liked: false });
}
