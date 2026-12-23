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
| Project grid | `app/_components/Work.jsx` |
| Experience, recognition, tools | `app/_components/Background.jsx` |
| Moving lines | `app/_components/Ribbon.jsx` |
| Colors, light and dark | `app/globals.css` |
| Link preview | `app/opengraph-image.png` |

## Adding a project

Add it to `projects` in `lib/data.js`. `video` is optional and plays on hover.
