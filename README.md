# Arzaka Portfolio

Next.js 14 (App Router) and Tailwind. No env vars needed.

```bash
npm install
npm run dev
```

## Where things live

| Change | File |
|---|---|
| Projects, highlights, experience, toolkit, socials | `lib/data.js` |
| Intro text | `app/_components/Hero.jsx` |
| Colors (day and night), animations | `app/globals.css` |
| Campus drawing | `app/_components/Campus.jsx` |
| Small drawings in Experience | `app/_components/Drawings.jsx` |
| Link preview | `app/opengraph-image.png` |

## Motion

All loops are CSS on SVG parts. Clicking the sun switches the page to night. The Pause button stops every loop, and `prefers-reduced-motion` turns them off.
