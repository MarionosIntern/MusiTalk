import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "./api.js";

export default function AuthForm({ mode }) {
  const navigate = useNavigate();
  const isRegister = mode === "register";
  const [form, setForm] = useState({
    username: "",
    email: "",
    identifier: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api(isRegister ? "/api/auth/register" : "/api/auth/login", {
        method: "POST",
        body: isRegister
          ? {
              username: form.username,
              email: form.email,
              password: form.password,
            }
          : { identifier: form.identifier, password: form.password },
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <h1>{isRegister ? "Create your account" : "Log in"}</h1>
      <form onSubmit={onSubmit}>
        {isRegister ? (
          <>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                value={form.username}
                onChange={set("username")}
                autoComplete="username"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={set("email")}
                autoComplete="email"
                required
              />
            </div>
          </>
        ) : (
          <div className="field">
            <label htmlFor="identifier">Username or email</label>
            <input
              id="identifier"
              value={form.identifier}
              onChange={set("identifier")}
              autoComplete="username"
              required
            />
          </div>
        )}
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={set("password")}
            minLength={isRegister ? 8 : undefined}
            autoComplete={isRegister ? "new-password" : "current-password"}
            required
          />
        </div>
        <p className="error" role="alert">
          {error}
        </p>
        <button className="btn primary" disabled={busy}>
          {isRegister ? "Create account" : "Log in"}
        </button>
      </form>
      <p className="lede" style={{ marginTop: 20 }}>
        {isRegister ? (
          <>
            Already have an account? <Link to="/login">Log in</Link>
          </>
        ) : (
          <>
            New here? <Link to="/register">Create an account</Link>
          </>
        )}
      </p>
    </div>
  );
}
