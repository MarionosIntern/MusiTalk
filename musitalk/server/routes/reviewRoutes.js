import { Router } from "express";
import { asyncHandler as h } from "../utils/http.js";
import { requireAuth } from "../middleware/auth.js";
import * as c from "../controllers/reviewController.js";

const router = Router();
router.put("/:id", requireAuth, h(c.update));
router.delete("/:id", requireAuth, h(c.remove));
export default router;
