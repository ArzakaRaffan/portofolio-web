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
| Scrolling, walking, keys and swipes | `app/_components/World.jsx` |
| What stands along the road | `app/_components/Stops.jsx` |
| Hills, clouds, sun and stars | `app/_components/Scenery.jsx` |
| Light and dark switch | `app/_components/DayNight.jsx` |
| Project dialog | `app/_components/Closer.jsx` |
| Sizes, colors, opening animation | `app/globals.css` |
| Link preview | `app/opengraph-image.png` |

## Adding a project

Add it to `projects` in `lib/data.js`. `figure` is the name of a sprite in `lib/sprites.js`, one per entry. `video` is optional.

## Motion

Scrolling down walks the character to the right. The page is as tall as the road is long, so adding a stop makes it longer by itself. By day the light turns from morning to sunset along the road. The button in the menu switches to night, the first visit follows the system setting. A drawing only plays while the character stands next to it. The Pause button stops the drawings, and `prefers-reduced-motion` also removes the walking.
