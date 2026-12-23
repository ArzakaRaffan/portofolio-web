# Arzaka Portfolio

Source of arzakaraffan.me. Next.js 14 (App Router) and Tailwind. The games live in their own repo, `games`.

```bash
npm install
npm run dev
```

## Where things live

| Change | File |
|---|---|
| Projects, awards, experience, toolkit, socials | `lib/data.js` |
| Headline, intro, section order | `app/page.jsx` |
| Project rows | `app/_components/Projects.jsx` |
| The room drawing and its colors | `scripts/room.py`, writes to `public/assets/room/` |
| What moves in the room, light and dark | `app/globals.css` |
| Netflix lists and Spotify profile on the computer | `lib/desktop.js` |
| Pixel icons | `lib/sprites.js` |
| Link preview | `app/opengraph-image.png` |

## Now playing

`app/api/now-playing` reads the current song from Spotify. It needs `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` and `SPOTIFY_REFRESH_TOKEN` in the Vercel project settings, or in `.env.local` to try it locally. Without them the window says Spotify is not answering.

The script below logs in to Spotify, stores the three values in Vercel and redeploys. The login lasts six months, then run it again. The Spotify app needs `http://127.0.0.1:8888/callback` as a redirect URI.

```bash
node scripts/spotify-login.mjs
```

## Adding a project

Add it to `projects` in `lib/data.js`. `figure` is the name of an icon in `lib/sprites.js`. `video` is optional and plays while the row is open.
