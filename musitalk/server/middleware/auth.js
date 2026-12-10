import jwt from "jsonwebtoken";
import { ApiError } from "../utils/http.js";

const COOKIE = "musictalk_session";
const isProd = process.env.NODE_ENV === "production";
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: isProd,
  path: "/",
};

function secret() {
  if (!process.env.AUTH_SECRET) throw new Error("AUTH_SECRET is not set");
  return process.env.AUTH_SECRET;
}

export function createSession(res, user) {
  const token = jwt.sign({ username: user.username }, secret(), {
    subject: String(user.id),
    expiresIn: "7d",
  });
  res.cookie(COOKIE, token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export const destroySession = (res) => res.clearCookie(COOKIE, cookieOptions);

// Runs on every /api request: sets req.user (or null) from the login cookie.
export function loadUser(req, _res, next) {
  req.user = null;
  const token = req.cookies?.[COOKIE];
  if (token) {
    try {
      const p = jwt.verify(token, secret());
      req.user = { id: Number(p.sub), username: p.username };
    } catch {
      /* expired or tampered token: treat as logged out */
    }
  }
  next();
}

export function requireAuth(req, _res, next) {
  if (!req.user) return next(new ApiError(401, "Log in to do that"));
  next();
}
