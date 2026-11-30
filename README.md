VORTEXT // MACVG — MERGED BUILD (MEGA INDEX)

This is the fully merged Vortext + MacVG build.

THE BUILD:
- A single self-contained `index.html` (the MEGA file) — Vortext UI + MacVG gaming hub in one file.
- All CSS is inlined (`<style>` block), all JS is inlined (`<script>` blocks), and the full
  MacVG games library is embedded into the page (`window.__macvgGames = [...]`).
- Runtime assets still referenced: CDN fonts/icon (Orbitron, Rajdhani, Font Awesome, MathJax, marked)
  and local media (`Videos/*.mp4`, `Netflix.mp4`).

WHAT IT INCLUDES:
- Vortext UI: boot sequence, lock screen, wallpapers, dock, start menu, app windows, context menus,
  media player, Ciri assistant, settings, toasts.
- MacVG content: Vortext // Hub app (hero, search, sort, filters, favorites, random, game grid) living in
  `<template id="cine-hub-template">`, game windows (`win-cine-game-<id>`) with favorite/share/fullscreen.

HOW TO RUN:
- Open `index.html` directly in a browser (static site, no build step needed).

MERGE NOTES:
- Vortext UI: `index.html`, `style.css`, `script.js`.
- MacVG content: `script/Apps/Cine/games.json` + hub logic in `script.js`.
- Current deployable entry: single `index.html` (MEGA).
