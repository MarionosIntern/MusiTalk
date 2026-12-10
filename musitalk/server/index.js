import express from "express";
import cookieParser from "cookie-parser";
import path from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadUser } from "./middleware/auth.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import songRoutes from "./routes/songRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

const app = express();
app.set("trust proxy", 1); // Render sits behind a proxy
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api", loadUser);
app.use("/api/auth", authRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api", (_req, res) =>
  res.status(404).json({ error: "Route not found" }),
);

// In production the same service serves the built React app.
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "../dist");
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api\/).*/, (_req, res) =>
    res.sendFile(path.join(dist, "index.html")),
  );
}

app.use(errorHandler);

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`MusicTalk running on port ${port}`));
