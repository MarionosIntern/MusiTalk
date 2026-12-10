import { Router } from "express";
import { asyncHandler as h } from "../utils/http.js";
import { requireAuth } from "../middleware/auth.js";
import * as songs from "../controllers/songController.js";
import * as reviews from "../controllers/reviewController.js";

const router = Router();
router.get("/:id", h(songs.getSong));
router.post("/:id/reviews", requireAuth, h(reviews.create));
export default router;
