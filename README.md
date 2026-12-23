# Arzaka Portfolio

Source of arzakaraffan.me. Next.js 14 (App Router) and Tailwind. No env vars needed. The games live in their own repo, `games`.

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
| Pixel icons | `lib/sprites.js` |
| Link preview | `app/opengraph-image.png` |

## Adding a project

Add it to `projects` in `lib/data.js`. `figure` is the name of an icon in `lib/sprites.js`. `video` is optional and plays while the row is open.
