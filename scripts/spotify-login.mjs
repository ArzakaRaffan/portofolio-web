// Gets the refresh token behind "Now playing". Spotify ends it after six months, then run this again.
// Run: node --env-file=.env.local scripts/spotify-login.mjs
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } = process.env;
if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) throw new Error("Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local");

const redirect_uri = "http://127.0.0.1:8888/callback";
const state = randomUUID();

const server = createServer(async (req, res) => {
  const { pathname, searchParams } = new URL(req.url, redirect_uri);
  if (pathname !== "/callback") return res.writeHead(404).end();
  if (searchParams.get("state") !== state || !searchParams.get("code")) return res.writeHead(400).end("Login was not completed. Open the link from the terminal again.");

  const answer = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64")}` },
    body: new URLSearchParams({ grant_type: "authorization_code", code: searchParams.get("code"), redirect_uri }),
  });
  const { refresh_token, error } = await answer.json();
  res.end(refresh_token ? "Done, back to the terminal." : `Spotify said: ${error}`);
  console.log(refresh_token ? `\nSPOTIFY_REFRESH_TOKEN=${refresh_token}\n\nKeep it secret: it goes in Vercel and .env.local only.` : `Spotify said: ${error}`);
  server.close();
});

server.listen(8888, "127.0.0.1", () => {
  const query = new URLSearchParams({ client_id: SPOTIFY_CLIENT_ID, response_type: "code", redirect_uri, state, scope: "user-read-currently-playing" });
  console.log(`Open this and log in:\nhttps://accounts.spotify.com/authorize?${query}`);
});
