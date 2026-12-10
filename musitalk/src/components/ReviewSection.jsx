import { Link } from "react-router-dom";
import { useState } from "react";
import { api } from "./api.js";
import { Stars, StarInput } from "./Stars.jsx";

const fmt = (d) =>
  new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

function ReviewForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [comment, setComment] = useState(initial?.comment ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!rating) return setError("Choose a star rating first");
    setBusy(true);
    setError("");
    try {
      await onSubmit({ rating, comment });
      if (!initial) {
        setRating(0);
        setComment("");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="review-form" onSubmit={submit}>
      <StarInput value={rating} onChange={setRating} />
      <div className="field">
        <label htmlFor={`c-${initial?.id ?? "new"}`}>Comment (optional)</label>
        <textarea
          id={`c-${initial?.id ?? "new"}`}
          rows={3}
          maxLength={1000}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What stood out about this song?"
        />
      </div>
      <p className="error" role="alert">
        {error}
      </p>
      <div className="actions">
        <button className="btn primary" disabled={busy}>
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default function ReviewSection({ songId, reviews, viewerId, onChange }) {
  const [editingId, setEditingId] = useState(null);
  const mine = reviews.find((r) => r.userId === viewerId);

  async function create(data) {
    await api(`/api/songs/${songId}/reviews`, { method: "POST", body: data });
    await onChange();
  }
  async function update(id, data) {
    await api(`/api/reviews/${id}`, { method: "PUT", body: data });
    setEditingId(null);
    await onChange();
  }
  async function remove(id) {
    if (!confirm("Delete your review?")) return;
    await api(`/api/reviews/${id}`, { method: "DELETE" });
    await onChange();
  }

  return (
    <section className="talk" aria-labelledby="talk-h">
      <h2 id="talk-h">What people are saying</h2>

      {viewerId && !mine && (
        <ReviewForm submitLabel="Post review" onSubmit={create} />
      )}
      {!viewerId && (
        <p className="empty" style={{ padding: "0 0 20px" }}>
          <Link to="/login">Log in</Link> to rate this song and join the
          conversation.
        </p>
      )}

      {reviews.length === 0 && (
        <p className="empty">
          No reviews yet. Be the first to share what you think.
        </p>
      )}
      <ul className="thread">
        {reviews.map((r) => (
          <li className="comment" key={r.id}>
            {editingId === r.id ? (
              <ReviewForm
                initial={r}
                submitLabel="Save changes"
                onSubmit={(d) => update(r.id, d)}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <>
                <header>
                  <span className="who">{r.username}</span>
                  <Stars value={r.rating} />
                  <time dateTime={r.createdAt}>
                    {fmt(r.createdAt)}
                    {r.updatedAt !== r.createdAt && " (edited)"}
                  </time>
                </header>
                {r.comment && <p>{r.comment}</p>}
                {r.userId === viewerId && (
                  <div className="actions">
                    <button
                      className="btn small"
                      onClick={() => setEditingId(r.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn small danger"
                      onClick={() => remove(r.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
