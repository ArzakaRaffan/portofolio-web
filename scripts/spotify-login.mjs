// Connects "Now playing" to my Spotify: log in, store the keys in Vercel, redeploy.
// Spotify ends the login after six months, then run this again: node scripts/spotify-login.mjs
import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { createInterface } from "node:readline/promises";

const REDIRECT_URI = "http://127.0.0.1:8888/callback";
const VERCEL = "npx --yes vercel@69";
const TEAM = "--scope arzakaraffans-projects";

const terminal = createInterface({ input: process.stdin, output: process.stdout });
const clientId = (await terminal.question("Spotify Client ID: ")).trim();
const clientSecret = (await terminal.question("Spotify Client secret: ")).trim();
terminal.close();

/** Waits for Spotify to send the browser back here with a code. */
function login() {
  const state = randomUUID();
  const query = new URLSearchParams({ client_id: clientId, response_type: "code", redirect_uri: REDIRECT_URI, state, scope: "user-read-currently-playing user-read-recently-played" });
  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const { pathname, searchParams } = new URL(req.url, REDIRECT_URI);
      if (pathname !== "/callback") return res.writeHead(404).end();
      if (searchParams.get("state") !== state) return res.writeHead(400).end("This link is old. Open the one in the terminal.");
      res.writeHead(200, { Connection: "close" }).end("Back to the terminal.");
      server.close();
      if (searchParams.get("code")) resolve(searchParams.get("code"));
      else reject(new Error(`Spotify said: ${searchParams.get("error")}`));
    });
    server.on("error", reject);
    server.listen(8888, "127.0.0.1", () => console.log(`\nOpen this and log in:\nhttps://accounts.spotify.com/authorize?${query}\n`));
  });
}

const code = await login();
const answer = await fetch("https://accounts.spotify.com/api/token", {
  method: "POST",
  headers: { Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}` },
  body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }),
});
const { access_token: accessToken, refresh_token: refreshToken, error } = await answer.json();
if (!refreshToken) throw new Error(`Spotify said: ${error}`);

// Stops here when Spotify refuses the app, before anything in Vercel changes
const recent = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", { headers: { Authorization: `Bearer ${accessToken}` } });
if (!recent.ok) throw new Error(`Spotify said: ${recent.status} ${await recent.text()}`);
console.log(`Last played: ${(await recent.json()).items[0]?.track.name}`);

console.log("Spotify is connected. Now log in to Vercel.");
execSync(`${VERCEL} login`, { stdio: "inherit" });
const keys = { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: clientSecret, SPOTIFY_REFRESH_TOKEN: refreshToken };
for (const [name, value] of Object.entries(keys)) {
  // Through stdin, so the value never shows up in a command line
  execSync(`${VERCEL} env add ${name} --environment production --sensitive --force --yes --project arzakaraffan ${TEAM}`, { input: value, stdio: ["pipe", "inherit", "inherit"] });
}
execSync(`${VERCEL} redeploy arzakaraffan.me ${TEAM}`, { stdio: "inherit" });
console.log("\nDone. Play a song and open https://arzakaraffan.me/#computer");
