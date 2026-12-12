# Duel Simulator

A solo duel table for combo testing on iPhone. It runs as an offline Home Screen app. It's a virtual tabletop: it moves, tracks and remembers every card, and you apply card effects yourself.

## Files
- `index.html`: the whole app
- `sw.js`: offline helper (caches the app so it opens without a connection)
- `manifest.webmanifest`, `icon-*.png`: Home Screen name and icon

## Put it on your iPhone (one-time, online)
1. Create a free GitHub account, then a new **public** repository (for example `duel-sim`).
2. Upload all the files in this folder to the repository (Add file → Upload files → Commit).
3. Open Settings → Pages. Under "Build and deployment", choose Branch: `main`, folder `/ (root)`, and save.
4. After a minute your link appears there, such as `https://yourname.github.io/duel-sim/`.
5. Open that link in **Safari** on the iPhone. Tap Share → **Add to Home Screen**.
6. Open the app from the new icon once while online. After that it works offline.

Import your cards and decks **inside the Home Screen app**. Safari and the Home Screen app keep their data separately.

To update later, upload the new `index.html` (and change `CACHE` in `sw.js` to `duelsim-v2` and so on). Open the app online twice to pick up the update.

## Back up
Settings → Export backup makes one file with every card, image, deck and duel. On iPhone it opens the share sheet, so choose "Save to Files". Browsers can clear stored data, so back up often. Settings → Import backup restores it on any device.

## Quick controls
- **Drag** any card anywhere. It can go on a zone, off the zones, overlapping other cards, or on either side.
- **Tap** a card for its menu. **Press and hold** to read it full size.
- Drag hand cards **upward** onto the table. In Deck, GY, Extra and Banished viewers, drag a card **sideways** to place it.
- Tap a pile for its actions. The Deck menu has Draw, Shuffle, Search, View top, Excavate, Mill, Reveal and Banish.
- The **eye** button turns on Look mode. Cards are locked while it's on. Use the joystick to move, pinch or the slider to zoom, and the slider to tilt. Recentre resets the view.
- The **circular-arrows** button spins the table to the other side, so you can set up the opponent's board.
- The **list** button opens the log. Tap any line to rewind to it. You can also save checkpoints and restart with the same or a new opening hand.
- Desktop shortcuts: L for Look mode (then WASD to move, Q/E to tilt, +/- to zoom, R to recentre), F to flip, Ctrl+Z / Ctrl+Shift+Z for undo and redo.

## Cards
- Card creator → **Import images** turns many card pictures into cards at once. Each picture becomes a whole-card face, and the file name becomes the card name.
- Decks → Import accepts deck files from this app and `.ydk` lists. A `.ydk` creates blank cards named by their code. Import pictures named by those codes (such as `12345678.jpg`) and they attach automatically.
- No official card art, names or logos are included. The preset cards and card back are original placeholders.
