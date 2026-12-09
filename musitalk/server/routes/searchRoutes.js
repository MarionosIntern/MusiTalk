import { Router } from "express";
import { asyncHandler as h } from "../utils/http.js";
import * as c from "../controllers/searchController.js";

const router = Router();
router.get("/", h(c.search));
export default router;
