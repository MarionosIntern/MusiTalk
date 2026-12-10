import { ApiError } from "./utils/http.js";

let cached = { token: null, expiresAt: 0 };

// Client Credentials flow: no Spotify login for users, secret stays on the server.
async function getToken() {
  if (cached.token && Date.now() < cached.expiresAt - 30_000)
    return cached.token;

  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret)
    throw new ApiError(500, "Spotify credentials are not configured");

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new ApiError(502, "Could not authenticate with Spotify");

  const data = await res.json();
  cached = {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return cached.token;
}

async function spotifyGet(path) {
  const token = await getToken();
  const res = await fetch(`https://api.spotify.com/v1${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 404) throw new ApiError(404, "Song not found on Spotify");
  if (res.status === 429)
    throw new ApiError(429, "Spotify is busy. Try again in a moment");
  if (!res.ok) throw new ApiError(502, "Spotify request failed");
  return res.json();
}

const shape = (t) => ({
  spotifyId: t.id,
  title: t.name,
  artists: t.artists.map((a) => a.name).join(", "),
  album: t.album?.name ?? null,
  imageUrl: t.album?.images?.[1]?.url ?? t.album?.images?.[0]?.url ?? null,
  spotifyUrl: t.external_urls?.spotify ?? null,
});

export async function searchTracks(q) {
  const data = await spotifyGet(
    `/search?type=track&limit=10&q=${encodeURIComponent(q)}`,
  );
  return (data.tracks?.items ?? []).filter(Boolean).map(shape);
}

export async function getTrack(id) {
  return shape(await spotifyGet(`/tracks/${encodeURIComponent(id)}`));
}
