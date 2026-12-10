import bcrypt from "bcryptjs";
import { ApiError } from "../utils/http.js";
import { createSession, destroySession } from "../middleware/auth.js";
import * as users from "../models/userModel.js";

export async function register(req, res) {
  const body = req.body ?? {};
  const username = String(body.username ?? "").trim();
  const email = String(body.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(body.password ?? "");

  if (!/^[a-zA-Z0-9_]{3,30}$/.test(username))
    throw new ApiError(
      400,
      "Username must be 3-30 letters, numbers, or underscores",
    );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new ApiError(400, "Enter a valid email address");
  if (password.length < 8)
    throw new ApiError(400, "Password must be at least 8 characters");

  let user;
  try {
    user = await users.createUser({
      username,
      email,
      password: await bcrypt.hash(password, 10),
    });
  } catch (err) {
    if (err.code === "23505")
      throw new ApiError(409, "That username or email is already taken");
    throw err;
  }
  createSession(res, user);
  res.status(201).json({ user: { id: user.id, username: user.username } });
}

export async function login(req, res) {
  const body = req.body ?? {};
  const identifier = String(body.identifier ?? "").trim();
  const password = String(body.password ?? "");
  if (!identifier || !password)
    throw new ApiError(400, "Enter your username or email and password");

  const user = await users.findByLogin(identifier);
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new ApiError(401, "Incorrect username or password");

  createSession(res, user);
  res.json({ user: { id: user.id, username: user.username } });
}

export function logout(_req, res) {
  destroySession(res);
  res.json({ ok: true });
}

export function me(req, res) {
  res.json({ user: req.user });
}
