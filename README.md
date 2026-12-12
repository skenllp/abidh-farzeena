# Abidh & Farzeena — Wedding Reception Invitation

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure
- `index.html` – markup + SEO / Open Graph tags
- `css/styles.css` – all styling
- `js/config.js` – **all editable details** (families, venue, dates, map link, music, photo)
- `js/main.js` – opening sequence, reveals, countdown, calendar, share, music
- `assets/images|video|audio` – optimized assets (WebP, H.264 video)
- `scripts/set-domain.mjs` – swaps in your production URL for sharing tags

## Run locally
`python3 -m http.server 8080` then open http://localhost:8080 (or `npx serve`).
Do not open via `file://` — video and fonts behave differently.

## Fill in confirmed details (`js/config.js`)
- `reception.mapsUrl` → reveals **Get Directions**
- `reception.time` (e.g. `"19:00"`) → shown on the arch, used by the countdown and calendar
- `nikah.date` / `nikah.time` → shown in the Nikah section
- `assets.childhoodPhoto` → reveals “Written in Destiny” (hidden while `null`)
- `assets.music` → licensed instrumental only; add to `assets/audio/`. Starts after the tap, fades in, toggle appears.

## Deploy to Vercel
1. Push this folder to GitHub (or run `npx vercel` inside it).
2. Framework preset: **Other**. No build command. Output directory: `.` (root).
3. After you know the domain: `node scripts/set-domain.mjs https://your-domain.com`, redeploy.
   WhatsApp needs the absolute `og:image` URL; it caches previews, so re-share with a `?v=2` suffix to refresh.

## Notes
- The closed/open door frames were extracted from the supplied video (first and last frame). The hero uses the true final frame.
- Intro has a “Skip intro” button and falls back to the final frame if video can't play.
