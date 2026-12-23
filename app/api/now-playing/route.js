export const dynamic = "force-dynamic";

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;

async function login() {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64")}` },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: SPOTIFY_REFRESH_TOKEN }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Spotify login failed: ${res.status} ${(await res.json()).error}`);
  return (await res.json()).access_token;
}

/** The song I am playing or else the last one, or null. */
async function latestSong() {
  const token = await login();
  const player = async (path) => {
    const res = await fetch(`https://api.spotify.com/v1/me/player/${path}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (!res.ok) throw new Error(`Spotify player failed: ${res.status}`);
    // 204 when Spotify is not open anywhere
    return res.status === 204 ? null : res.json();
  };

  const now = await player("currently-playing");
  // Podcasts and ads are not songs, and files from my own disk have no page on Spotify to link to
  const playing = Boolean(now?.is_playing && now.currently_playing_type === "track" && !now.item.is_local);
  const track = playing ? now.item : (await player("recently-played?limit=1")).items[0]?.track;
  if (!track) return null;
  return {
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    cover: track.album.images[0].url,
    url: track.external_urls.spotify,
    playing,
  };
}

export async function GET() {
  try {
    // Vercel answers everybody from one copy for 15 seconds, so visitors do not use up my Spotify quota
    return Response.json({ song: await latestSong() }, { headers: { "Cache-Control": "public, s-maxage=15" } });
  } catch (error) {
    console.error(error.message);
    // Not 502: Cloudflare swaps the body of those for its own page and hides the reason
    return Response.json({ error: error.message }, { status: 503 });
  }
}
