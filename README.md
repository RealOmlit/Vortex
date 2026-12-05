# Vortex

Vortex combines a desktop-style home screen, a searchable game catalog, and
embedded video playback in one static web app.

## Run

Serve this folder over HTTP or HTTPS and open the site in a modern browser.
Service workers are not available when opening `index.html` directly as a
`file://` URL. GitHub Pages provides the HTTPS origin required for offline
installation.

On the first visit, let the page finish loading so Vortex can cache its shell
and catalog data. Add Vortex to your device's home screen to launch it like an
app. Catalog games and streaming providers require an internet connection.

## Games and video

The searchable catalog contains games hosted by third parties. Vortex Video
plays the anime clips included in `Videos/` and can embed official YouTube
trailers or clips. Full movies and subscription streams must be watched through
their licensed providers.

## Project layout

- `index.html` — Vortex desktop and game hub.
- `sw.js` and `manifest.webmanifest` — offline shell caching and app install metadata.
- `script/Apps/Cine/games.json` — game catalog.
- `script/Apps/Video/` — embedded local video player.
- `Streaming/` — movie discovery, details, search, trailers, and official service links.
- `script/Apps/Icons/` — distinct desktop dock logos.
- `Videos/` — desktop, lock-screen, and boot media; Rainy City is the animated desktop default.
