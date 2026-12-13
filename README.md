# Maria & Milan – Engagement Invitation (React + Vite + TypeScript)

Single page: cover, hero, verse + date, countdown, families + ceremony, engagement party (calendar), two venue maps, day schedule, sideways photo notebook, blessings, footer.

## Run locally
    npm install
    npm run dev

## Change text, dates, venues
Everything is in `src/invites.ts` (families, church, party venue, schedule, verse, calendar link).
Colours are the CSS variables at the top of `src/styles.css`.

## Photos
- Opening (cover) image: `src/assets/cover.jpg`. Top of page image: `src/assets/hero.jpg`.
- Notebook gallery: `src/assets/gallery/` has 5 photos (01.jpg to 05.jpg). Replace them using the same names. On phones the notebook scrolls sideways.
- WhatsApp link preview: `public/images/og-thumb.jpg` (1200x630)
- Music: `public/audio/music.mp3`. Starts when guests tap "Open Invitation".

## Venues
Two separate locations with their own maps: the church (ceremony) and Nokian Atrium (party). Edit `CHURCH` and `PARTY` in `src/invites.ts`.

## Deploy to Vercel
Push to GitHub and import the repo (Vercel detects Vite), or run `npx vercel`.
