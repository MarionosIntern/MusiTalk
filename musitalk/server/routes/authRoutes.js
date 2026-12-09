import { Router } from "express";
import { asyncHandler as h } from "../utils/http.js";
import * as c from "../controllers/authController.js";

const router = Router();
router.post("/register", h(c.register));
router.post("/login", h(c.login));
router.post("/logout", c.logout);
router.get("/me", c.me);
export default router;
