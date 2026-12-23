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
| Netflix lists, Spotify profile and notes on the computer | `lib/desktop.js` |
| Fishing game on the computer | `app/_components/Fishing.jsx` |
| Playlists on the computer | `lib/songs.js` |
| Pixel icons | `lib/sprites.js` |
| Link preview | `app/opengraph-image.png` |

## Now playing

`app/api/now-playing` reads the current song, or the last one, from ListenBrainz, which follows my Spotify account, and the cover from Spotify's public embed data. No keys are needed. If songs stop showing up, reconnect Spotify at https://listenbrainz.org/settings/music-services/details/.

## Adding a project

Add it to `projects` in `lib/data.js`. `figure` is the name of an icon in `lib/sprites.js`. `video` is optional and plays while the row is open.
