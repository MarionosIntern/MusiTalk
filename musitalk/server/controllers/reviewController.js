import { ApiError } from "../utils/http.js";
import { ensureSong } from "./songController.js";
import * as reviews from "../models/reviewModel.js";

function validate(body = {}) {
  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    throw new ApiError(400, "Rating must be a whole number from 1 to 5");
  const comment = String(body.comment ?? "").trim();
  if (comment.length > 1000)
    throw new ApiError(400, "Comments are limited to 1000 characters");
  return { rating, comment: comment || null };
}

// Returns the numeric review id after confirming it exists and belongs to the user.
async function loadOwned(rawId, userId) {
  const id = Number(rawId);
  if (!Number.isInteger(id)) throw new ApiError(400, "Invalid review id");
  const review = await reviews.findById(id);
  if (!review) throw new ApiError(404, "Review not found");
  if (review.userId !== userId)
    throw new ApiError(403, "You can only change your own reviews");
  return id;
}

export async function create(req, res) {
  const data = validate(req.body);
  await ensureSong(req.params.id);
  try {
    const review = await reviews.createReview({
      userId: req.user.id,
      songId: req.params.id,
      ...data,
    });
    res.status(201).json({ review });
  } catch (err) {
    if (err.code === "23505")
      throw new ApiError(
        409,
        "You already reviewed this song. Edit your review instead",
      );
    throw err;
  }
}

export async function update(req, res) {
  const id = await loadOwned(req.params.id, req.user.id);
  res.json({ review: await reviews.updateReview(id, validate(req.body)) });
}

export async function remove(req, res) {
  const id = await loadOwned(req.params.id, req.user.id);
  await reviews.deleteReview(id);
  res.json({ ok: true });
}
