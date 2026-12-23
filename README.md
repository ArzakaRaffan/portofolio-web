# Arzaka Portfolio

Next.js 14 (App Router) and Tailwind. No env vars needed.

```bash
npm install
npm run dev
```

## Where things live

| Change | File |
|---|---|
| Projects, awards, experience, toolkit, socials | `lib/data.js` |
| Pixel drawings and their colors | `lib/sprites.js` |
| How the pixels move | `app/_components/Stage.jsx` |
| Intro text, scroll and hover logic | `app/_components/Portfolio.jsx` |
| Section background colors | `tailwind.config.js` |
| Link preview | `app/opengraph-image.png` |

## Adding a project

Add it to `projects` in `lib/data.js`. `figure` is the name of a sprite in `lib/sprites.js`, one per entry. `video` is optional.

## Motion

One canvas holds 1300 pixels that rebuild into the sprite of whatever is in the middle of the screen or under the cursor. The Pause button and `prefers-reduced-motion` show still sprites instead.
