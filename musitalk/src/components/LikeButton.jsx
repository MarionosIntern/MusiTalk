import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "./api.js";

export default function LikeButton({ songId, liked, onChange }) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    try {
      if (liked) await api(`/api/likes/${songId}`, { method: "DELETE" });
      else await api("/api/likes", { method: "POST", body: { songId } });
      onChange?.(!liked);
    } catch (err) {
      if (err.status === 401) navigate("/login");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      className="like"
      aria-pressed={liked}
      onClick={toggle}
      disabled={busy}
    >
      <span aria-hidden="true">{liked ? "♥" : "♡"}</span>{" "}
      {liked ? "Liked" : "Like"}
    </button>
  );
}
