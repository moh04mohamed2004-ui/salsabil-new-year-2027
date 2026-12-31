# Salsabil — A Gift for 2027

A mobile-first, five-stage digital gift with an animated gift box, an Arabic letter, an Algeria-time New Year clock, twelve interactive wishes, and a glowing particle heart.

## Open the gift

Open `dist/index.html` in a modern browser. This self-contained version works offline and requires no installation. Tap the music control to play the supplied M4A recording. Sound effects play after interaction.

## Publish a single URL

Upload the contents of `dist` to any static website host. The entry page is `index.html`. No server-side application, database, or external assets are needed. The published page contains the personalized messages and will be visible to anyone with access to its URL.

## Edit and rebuild

Edit `config.js` to customize the recipient, messages, wishes, palette, countdown target, and audio levels. The source is split across `index.html`, `styles.css`, `art.js`, `audio.js`, `particles.js`, and `app.js`.

With Node.js installed, run:

```text
node tests.js
node effects.test.js
node build.js
```

The build writes the standalone page to `dist/index.html`. For development, serve this folder with `python -m http.server 8000` and open `http://localhost:8000`.

## Clock and accessibility

The countdown targets midnight on 1 January 2027 in Algeria (23:00 UTC on 31 December 2026). After that moment, the clock displays the celebration immediately. Progress is retained in the current browser tab when storage is available. The experience supports keyboard controls and reduced-motion preferences.

The supplied recording is stored in `assets/background.m4a` and embedded in the standalone build. Interaction effects are synthesized locally with Web Audio. Audio availability depends on browser support and the device's playback settings.
