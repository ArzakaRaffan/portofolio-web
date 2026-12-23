export const dynamic = "force-dynamic";

const LISTENBRAINZ = "https://api.listenbrainz.org/1/user/arzakaraffan/playing-now";

async function read(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
  return res.json();
}

/** The song I am playing, or null. ListenBrainz follows my Spotify, and Spotify gives the cover to anybody. */
async function currentSong() {
  const { payload } = await read(LISTENBRAINZ);
  if (!payload.listens.length) return null;
  const { track_name, artist_name, additional_info } = payload.listens[0].track_metadata;
  const url = additional_info.origin_url;
  const { thumbnail_url } = await read(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`);
  return { title: track_name, artist: artist_name, cover: thumbnail_url, url };
}

export async function GET() {
  try {
    // Vercel answers everybody from one copy for 15 seconds, so visitors do not reach ListenBrainz each time
    return Response.json({ playing: await currentSong() }, { headers: { "Cache-Control": "public, s-maxage=15" } });
  } catch (error) {
    console.error(error.message);
    // Not 502: Cloudflare swaps the body of those for its own page and hides the reason
    return Response.json({ error: error.message }, { status: 503 });
  }
}
