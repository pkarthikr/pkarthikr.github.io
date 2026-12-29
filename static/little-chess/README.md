# Little chess lessons

28 ten-minute chess lessons for a parent teaching a young child, with a tappable board, a mini-game for each lesson and a progress log.

It's a static site with no build step, no accounts and no tracking. After the first visit it works fully offline. The log is stored only in the browser or installed app on your device. Use **Log > Save a backup** to keep a copy or move it to another device.

## Files

- `index.html`: the app
- `lessons.js`: all lesson text and board positions
- `sw.js`: offline support

## Making changes

Edit the files and push to `main`. Change `VERSION` in `sw.js` each time, or installed copies keep the old version. The app picks up an update the next time it's fully closed and reopened.

To run it locally: `python3 -m http.server`, then open http://localhost:8000.

Fonts: Baloo 2 and Figtree, both under the SIL Open Font License (see `fonts/`).
