export const dynamic = "force-dynamic";

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;

async function accessToken() {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64")}` },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: SPOTIFY_REFRESH_TOKEN }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Spotify login failed: ${res.status} ${(await res.json()).error}`);
  return (await res.json()).access_token;
}

/** The song I am playing, or null. */
async function currentSong() {
  const res = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
    headers: { Authorization: `Bearer ${await accessToken()}` },
    cache: "no-store",
  });
  if (res.status === 204) return null;
  if (!res.ok) throw new Error(`Spotify player failed: ${res.status} ${await res.text()}`);
  const { is_playing, currently_playing_type, item } = await res.json();
  // Files from my own disk have no page on Spotify to link to
  if (!is_playing || currently_playing_type !== "track" || item.is_local) return null;
  return {
    title: item.name,
    artist: item.artists.map((artist) => artist.name).join(", "),
    cover: item.album.images[0].url,
    url: item.external_urls.spotify,
  };
}

export async function GET() {
  try {
    // Vercel answers everybody from one copy for 15 seconds, so visitors do not use up my Spotify quota
    return Response.json({ playing: await currentSong() }, { headers: { "Cache-Control": "public, s-maxage=15" } });
  } catch (error) {
    console.error(error.message);
    // Not 502: Cloudflare swaps the body of those for its own page and hides the reason
    return Response.json({ error: error.message }, { status: 503 });
  }
}
