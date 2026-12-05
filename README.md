# Vortex

Vortex combines a desktop-style home screen, a searchable game catalog, and
movie discovery in one static web app.

## Run

Serve this folder over HTTP or HTTPS and open the site in a modern browser.
Service workers are not available when opening `index.html` directly as a
`file://` URL. GitHub Pages provides the HTTPS origin required for offline
installation.

On the first visit, let the page finish loading so Vortex can cache its shell
and catalog data. Add Vortex to your device's home screen to launch it like an
app. Catalog games and streaming providers require an internet connection.

## Games and movies

The searchable catalog contains games hosted by third parties. The movie
catalog provides discovery, details, and trailers; full movies and subscription
streams must be watched through their licensed providers.

## Project layout

- `index.html` — Vortex desktop and game hub.
- `sw.js` and `manifest.webmanifest` — offline shell caching and app install metadata.
- `script/Apps/Cine/games.json` — game catalog.
- `Streaming/` — movie discovery, details, search, trailers, and official service links.
- `script/Apps/Icons/` — distinct desktop dock logos.
- `Videos/` — desktop, lock-screen, and boot wallpaper media; Rainy City is the animated desktop default.
