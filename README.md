# Ammar Hossam · portfolio

A one-page portfolio built as an operations console: a boot sequence, a live terminal,
mission files you can open, and a service record. Plain HTML, CSS and one small JS file.
No frameworks, no build step, no trackers, no fonts fetched from anywhere.

Live: _add the Vercel URL here after the first deploy._

## What is inside

- `index.html` — the page and all content
- `styles.css` — the whole design system
- `app.js` — boot sequence, terminal commands, mission briefings, clock, scroll reveals
- `favicon.svg` — the radar mark

## Run it locally

Open `index.html` in a browser. That is it. There is no build step.

If you prefer a local server:

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080

## Terminal commands

`help`, `whoami`, `missions`, `open 1` to `open 4`, `stack`, `record`, `contact`, `ls`, `clear`.
`/` focuses the input, `Esc` closes a briefing.

## Deploy

**Vercel:** import this repository as a project. Framework preset: *Other*. No build command,
output directory is the repository root. Every push to `main` redeploys.

**Anywhere else:** it is a static folder. Drop it on Cloudflare Pages, Netlify, GitHub Pages or S3.

## Content

Every project claim on the page comes from the repositories and live sites themselves:

- [SciLab](https://github.com/Ammarhossamalqahran/scilab) — https://scilab-wheat.vercel.app/
- [SmartAttend](https://github.com/Ammarhossamalqahran/Smart)
- [The Last Floor](https://github.com/Ammarhossamalqahran/the-last-floor)
- [Al-Tawakol Steel](https://galva-altawakol.com/ar/)
- [Ofoq Student Club](https://linktr.ee/ofoq.su.tech)

No counters, no analytics, no third-party scripts.
