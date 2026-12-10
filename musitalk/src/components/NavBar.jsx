import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "./api.js";

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Re-check who is logged in whenever the page changes (covers login and logout).
  useEffect(() => {
    api("/api/auth/me")
      .then((d) => setUser(d.user))
      .catch(() => setUser(null));
  }, [pathname]);

  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    setUser(null);
    navigate("/");
  }

  return (
    <nav className="nav" aria-label="Main">
      <Link className="brand" to="/">
        Music<span>Talk</span>
      </Link>
      <ul>
        <li>
          <NavLink to="/" end>
            Search
          </NavLink>
        </li>
        {user ? (
          <>
            <li>
              <NavLink to="/liked">Liked songs</NavLink>
            </li>
            <li>
              Signed in as <strong>{user.username}</strong>
            </li>
            <li>
              <button className="linkbtn" onClick={logout}>
                Log out
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/login">Log in</NavLink>
            </li>
            <li>
              <Link className="btn primary small" to="/register">
                Create account
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
