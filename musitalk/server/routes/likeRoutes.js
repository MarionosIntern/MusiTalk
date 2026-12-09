import { Router } from "express";
import { asyncHandler as h } from "../utils/http.js";
import { requireAuth } from "../middleware/auth.js";
import * as c from "../controllers/likeController.js";

const router = Router();
router.use(requireAuth);
router.get("/", h(c.list));
router.post("/", h(c.add));
router.delete("/:songId", h(c.remove));
export default router;
