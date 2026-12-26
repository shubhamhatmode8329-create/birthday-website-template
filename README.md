# Alex's World — Cinematic Birthday Website (React)

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · Lucide icons. JavaScript only (no TypeScript).

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

## Where things live
```
public/assets/photos/photo-01.jpg … photo-20.jpg   your 20 photos (same filenames)
public/assets/music/song-01.mp3 … song-03.mp3       your 3 songs (not included; add your own licensed audio)
src/data/content.js     ALL personal content: letter, story, memories, captions, 100 reasons,
                        gifts, hug/kiss messages, secret password + message, songs, birthday date
src/sections/           the 12 pages (Welcome … Final)
src/components/         UI.jsx (magnetic button, headings, reveals) · Ambient.jsx (hearts, glow, cursor, FX canvas)
src/hooks/useAudio.js   shared music player (never autoplays)
src/lib/fx.js           confetti / hearts / petals / fireworks engine
src/App.jsx             page flow, transitions, unlock rules, menu, progress
src/index.css           colour themes (dark / light / blush) and fonts
```
Replace a photo or song by overwriting the file with the same name. To add more, extend `photos` / `songs` in `src/data/content.js`.
The secret password is `password` in `content.js` (not case-sensitive). It is only a playful lock, not real security.

## Navigation
One page at a time with Back / Next buttons, a `03 / 12` counter and glowing dots. The ☰ menu lists pages already reached. Next unlocks after the key moment of each page: open the letter, discover 3 reasons, open a photo, open all gifts, send a hug and a kiss, unlock the secret. Button labels, themes, transitions and rules are in the `PAGES` / `GATES` tables at the top of `src/App.jsx`. When the countdown reaches zero during a visit, the site jumps to the finale.

## Deploy
**GitHub:** `git init && git add . && git commit -m "Alex world" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
**Vercel:** import the repo → Framework: Vite → Build `npm run build` → Output `dist` → Deploy. (`vite.config.js` uses `base: "./"`, so it works at any path.)

## Notes
Fonts (Cormorant Garamond, Manrope, Allura) load from Google Fonts, so internet is needed on first load. Reduced-motion settings are respected. Music starts only when she presses play.

## Privacy / demo
Original photos and audio were removed. Placeholder images are included. Add your own licensed audio before using the music player. Demo password: demo (not secure). Before publishing, review all text and replace sample content.
