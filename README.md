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

## Attacks
Tap any face-up card on the table and choose **Attack…**, then tap the target card or **Direct**. Any card can attack any other card or attack directly, whatever else is on the field. The card lunges at its target and returns, and the log notes the ATK/DEF numbers. You adjust LP yourself. Attacks show in replays too.

## Summoning, destroying and hidden cards
- **Choose where it goes:** Summon, Set, Activate, Defense and Pendulum Zone from a card's menu now light up the zones that fit. Tap one, or tap anywhere on the table for free placement. **Auto** picks the first free zone for you.
- **💥 Destroy** is in every card's menu. The card shakes with a red burst, then moves to its owner's GY (a Pendulum Monster on the field goes face-up to the Extra Deck, and tokens vanish). Table tools → **Destroy cards…** lets you tap several cards, then destroy them all at once. Replays show it.
- **⇡ Tribute** is in the menu of every card on the table. The card glows gold, lifts up, then goes to its owner's GY (a Pendulum Monster goes face-up to the Extra Deck, and a token fades away). Table tools → **Tribute cards…** tributes several at once. A monster's menu from the hand has **Tribute Summon…** and **Tribute Set…**: tap the Tributes (the prompt shows how many its Level usually needs), tap Tribute, then pick the zone. The log reads "Tribute Ember Squire, Tidecaller Scout for Cinder Tyrant" and then "Tribute Summon: Cinder Tyrant". Replays show both steps.
- Zone choices now light up only the free zones (or every zone if none are free). You can still tap any spot.
- **Shuffle face-down…** (Table tools) mixes the positions of a player's face-down monsters or Spells/Traps, or any cards you pick. The cards gather into one pile, mix, then deal back out, so you can't follow one card.
- **Secret** (Table tools, on by default) hides face-down cards on the table: menus, the full view and the log say "Face-down card" or "Set a monster". The full view has **Peek** if you really need to look.

## Declaring effects
Every card menu (table, hand, GY, banished, Deck and Extra viewers, Xyz materials) has **✦ Declare effect**. The card sparks, pops up so it can be read, and the log records it, for example "✦ P1 uses Cinder Tyrant (GY · P1)". Replays show it the same way.

## Results, replays and rules
- Table tools → **Declare result** picks the winner by profile picture, or a Draw. When a player's LP hits 0, the app offers to declare the winner for you.
- Table tools → **Replay** lets you watch the duel from the start, save it to Replays, or export a replay file. A replay has play/pause, step back/forward, jump to start/end, a scrubber, speeds 0.5× to 4×, and Follow, which turns the table to the active player. It stops at the result.
- Title → **Replays** lists saved replays and imports replay files. **Rules** is a searchable plain-language summary of the official rules.
- Settings → **Player profiles** sets each player's name and picture (default: red and blue orbs). In the deck builder, **Profile** gives a deck its own name and picture, which replaces the player's while that deck is used.

## Cards
- Card creator → **Import images** turns many card pictures into cards at once. Each picture becomes a whole-card face, and the file name becomes the card name.
- Decks → Import accepts deck files from this app and `.ydk` lists. A `.ydk` creates blank cards named by their code. Import pictures named by those codes (such as `12345678.jpg`) and they attach automatically.
- Card names are unique. Saving a card whose name matches one you already have (ignoring capitals and extra spaces) is blocked, with an option to open the existing card. Importing a deck uses the cards you already have, matched by name, instead of adding copies. If your library already has duplicates, Card creator shows a **Merge** button.
- Card creator → **Banlist** sets each card's limit (3, Semi-Limited 2, Limited 1, Forbidden 0). The deck builder enforces it while Limits are on, counting copies by card name.
- Card pictures: **Art in frame** draws the card from your fields, and a full card picture has its artwork cut out automatically, so you can edit the text. **Whole card** shows the picture as it is. **Adjust crop** fine-tunes the crop, **Reset picture** returns to the original picture, and **Remove picture** goes back to the plain frame. The original picture is kept, so switching modes never loses quality.
- No official card art, names or logos are included. The preset cards and card back are original placeholders.
