export const dynamic = "force-dynamic";

const LISTENBRAINZ = "https://api.listenbrainz.org/1/user/arzakaraffan";

async function read(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
  // ListenBrainz checks for bots with a web page when it is asked too often
  if (!res.headers.get("content-type").includes("json")) throw new Error(`${new URL(url).host} sent a page instead of data`);
  return res.json();
}

/** The song I am playing or else the last one, or null. ListenBrainz follows my Spotify, and Spotify gives the cover to anybody. */
async function latestSong() {
  const now = await read(`${LISTENBRAINZ}/playing-now`);
  const playing = now.payload.listens.length > 0;
  const { payload } = playing ? now : await read(`${LISTENBRAINZ}/listens?count=1`);
  const listen = payload.listens[0];
  if (!listen) return null;
  const { track_name, artist_name, additional_info } = listen.track_metadata;
  const url = additional_info.origin_url;
  const { thumbnail_url } = await read(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`);
  return { title: track_name, artist: artist_name, cover: thumbnail_url, url, playing };
}

export async function GET() {
  try {
    // ListenBrainz can take seconds. Vercel keeps one copy for 30 seconds, and for another minute hands it out while it gets the next.
    return Response.json({ song: await latestSong() }, { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } });
  } catch (error) {
    console.error(error.message);
    // Not 502: Cloudflare swaps the body of those for its own page and hides the reason
    return Response.json({ error: error.message }, { status: 503 });
  }
}
