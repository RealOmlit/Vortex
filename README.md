# Vortex

Vortex combines a desktop-style home screen, a searchable game catalog, and an
offline-ready arcade in one static web app.

## Run

Serve this folder over HTTP or HTTPS and open the site in a modern browser.
Service workers are not available when opening `index.html` directly as a
`file://` URL. GitHub Pages provides the HTTPS origin required for offline
installation.

On the first visit, let the page finish loading so Vortex can cache its shell,
catalog data, and offline arcade. After that, the shell, catalog, and the
included games remain available without a connection. Add Vortex to your
device's home screen to launch it like an app.

## Games and offline support

Vortex Offline Arcade includes 2048, Snake, and two-player Tic-tac-toe. These
games run locally and do not need a network connection. The larger catalog
contains games hosted by third parties; those games and their media may need
internet access and cannot be made reliably playable offline by this static
site.

## Project layout

- `index.html` — Vortex desktop and game hub.
- `sw.js` and `manifest.webmanifest` — offline shell caching and app install metadata.
- `script/Apps/Cine/games.json` — game catalog.
- `script/Apps/Offline/` — self-contained offline games and app icon.
- `script/Apps/Video/` — embedded local video player.
- `script/Apps/Icons/` — distinct desktop dock logos.
- `Videos/` — desktop, lock-screen, and boot media; Rainy City is the animated desktop default.
