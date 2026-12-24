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
| Netflix lists, Steam games and Spotify profile on the computer | `lib/desktop.js` |
| Playlists on the computer | `lib/songs.js` |
| Chess on the computer | `app/_components/Chess.jsx`, the cat's moves in `lib/catBrain.js` |
| Pixel icons | `lib/sprites.js` |
| Link preview | `app/opengraph-image.png` |

## Now playing

`app/api/now-playing` reads the current song, or the last one, from Spotify. It needs `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` and `SPOTIFY_REFRESH_TOKEN` in the Vercel project settings.

The script below logs in to Spotify, stores the three values in Vercel and redeploys. The login lasts six months, then run it again. The Spotify app needs `http://127.0.0.1:8888/callback` as a redirect URI, and its owner needs Spotify Premium.

```bash
node scripts/spotify-login.mjs
```

## Notes from visitors

The cork board in the room reads and writes `app/api/notes`, a Postgres table on Neon. It needs `DATABASE_URL` in the Vercel project settings and creates the table by itself. A new note shows up right away. Set its `approved` column to false to hide it, or delete the row.

## Adding a project

Add it to `projects` in `lib/data.js`. `figure` is the name of an icon in `lib/sprites.js`. `video` is optional and plays while the row is open.
