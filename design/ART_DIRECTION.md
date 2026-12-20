# Firefliers 2.0 art direction

Read this before drawing or restyling anything. It records the rules the current art follows, so new pieces match without anyone having to re-derive them. The living examples are in `index.html` (enemies, HUD, menus) and `design/src/` (the Haven, Root Tree, icons, projectiles, UI kit). `design/the-hollow.html` is the built review page.

## The one-line direction

A firefly's night: pixel art with Vampire Survivors' readability, Rain World's moody atmosphere, and none of the medieval trim. Warm light against a cold, quiet dark.

## Pillars

1. **Silhouette first.** Every creature, station and icon must read as a solid black shape. If it doesn't, fix the shape before adding detail.
2. **Warm light, calm green night.** The world is a dark, soft forest green (changed 2026-11-28 from teal-grey after player feedback that green is easier on the eyes and the meadow should feel like a dream paradise). Light is warm amber and gold, or a station's own colour. Bright, saturated colour is saved for creatures, pickups and light.
3. **Simple hub, deep tree.** A few stations, close together, each with its own light. Depth lives in the Root Tree, not in more rooms or menus.
4. **Few words.** Descriptions are a few words ("Dashes leave fire"). Players learn by trying things.

## Pixels

- Everything is drawn as small character grids and baked to canvas at load (`bake()` in `design/src/core.js`, `bakeFrame()` in `index.html`). Upper-case letters are shaded materials, lower-case letters are flat colours, `.` is empty.
- **Shading:** light comes from the top left. Each material uses a five-step ramp: deep shadow, shadow, base, light, highlight. Shadows lean cooler and more purple, highlights lean warmer. A dithered band runs into the lower third.
- **Outline:** one pixel, darker than both the sprite and the ground (near-black, slightly tinted to the creature). Elites swap it for a gold outline. The hit flash turns the body white and keeps the outline.
- **One pixel size per family:** every regular enemy uses `PX = 1.85` world units per art pixel, and every boss uses `PX_BOSS = 3.6`. Never mix pixel sizes side by side.
- **Never rotate sprites freely.** Creatures face right and flip to face the player. The only exceptions are things that are round or top-down (Eclipse, Weaver, thorns).
- **Two frames** are enough for most animation (walk, flap, flicker). Keep idle motion small.
- Draw at whole-number scale, with `imageSmoothingEnabled = false` and `image-rendering: pixelated`.

## Palette

| Use | Colours |
|---|---|
| Night ground | Run meadow `#0b1a12` to `#2f5e3d` with sparse pastel flowers (pink, sky, lavender, mint, never gold so they can't pass for XP). Hub grass `#0d1715` to `#335440` |
| Dream wash | Lavender at the top of the screen, mint in the middle, rose at the bottom, all very faint. Drifting motes cycle soft green, mint, pink, lavender and sky |
| UI ink, dim, mute | `#e9e4d6`, `#8d9491`, `#5d6563` |
| UI lines | `#283030`, `#465150`, highlight `#d8d2c2` |
| Gold (levels, primary buttons, owned) | `#f2c14e` |
| Mint (daily, done) | `#7fd6c2` |
| Danger | `#e8604c` |
| Amber ramp (currency, Root Tree) | `#5a2408 #9a4a10 #e08a1c #ffb83a #ffe7a0` |
| Stone / mossy stone / bark / leaf | see `P` in `design/src/core.js` |

Station lights: the Lantern Gate is warm `255,200,110`, the Elder Root is amber `255,170,60`, the Moonstone is mint `127,214,194` and the Roost is rose `255,150,170`.

## Creatures

- Each enemy is a night creature whose shape says what it does: fast things are narrow and pointy (gnat), tanks are wide and squat (toad), ranged enemies show where their shots come from (the bombardier beetle's tail nozzle), and splitters show what they split into (the brood jelly's grubs).
- Wind-ups must be visible: the puffcap swells and its cracks glow before it bursts, the Maw's jaw gapes when it inhales, and the Weaver tucks its legs before it pounces.
- Minions are smaller than the creature they serve, and bosses are much larger.
- Every creature reacts when hit and when it goes down, and both stay short so a crowded field still reads. A hit is a flinch of about a seventh of a second on top of the white flash, in one of four styles: soft bodies squish (tick, grub, brood jelly, gloomling, and the toad more gently), shells jolt (beetle, mole cricket, shieldback), fliers get knocked aside (gnat, moth, nightjar, hive wasp, dragonfly) and the puffcap swells. Bosses only squash a little, at most every half second. A death is a fall of a quarter to half a second that starts on a white frame: ticks and grubs splat into a fading puddle, gloomlings melt, brood jellies and puffcaps pop, fliers spin down, the nightjar tumbles with a few feathers, the beetle flips onto its back, the mole cricket sinks into the dirt, the shieldback slumps onto its plate, the toad deflates, the moth crumbles to dust, anything frozen shatters into four pieces of ice, and a boss shudders and collapses. At most 40 falls play at once and none off screen (`flinchPose`, `fallPose` and `drawFall` in `index.html`; the Bestiary plays the same ones).
- Later creatures (added 2026-11-25) each counter one habit and show their tell even in a crowd:
  - **Burrower** (mole cricket, big orange digging claws): a moving hump of dirt while buried, then an orange crack ring before it surfaces. It can't be hit underground.
  - **Shieldbacks** (bronze stag beetles behind a riveted steel plate): they march in lines of four or five, with a pale arc marking the plate side. They turn slowly.
  - **Dragonfly** (long teal body, pale solid wings): it draws a dashed strike line before it shoots along it.
  - A creature's first appearance shows a one-line banner on how to beat it.

## Projectiles

- **Yours:** warm, bright and pointed in the direction they fly.
- **Theirs:** round, deep red or magenta, with a dark core and a bright rim.
- They must never read alike, even in a crowd of both.

## World tiles

- 16×16 tiles, with 3 or 4 tones per material. Clusters wrap across tile edges so the grid doesn't show, and each ground type has at least two variants.
- Shadows go on one or two faces only and are never longer than a tile.
- The run's meadow is a calm, dark green, dark enough that creatures and your light still pop.

## The Haven (hub)

- The game always opens on the main menu (logo, bug cards, every way to play in one "Fly out" box). The Haven is a walkable place you visit from there. It was called the Hollow until 2026-11-25.
- **Stations:** the Lantern Gate and the Moonstone share the central plaza, because everything to do with playing lives in one spot (the Gate offers Night, Daily, Nightmare and How to play). Around it: the Elder Root (the Root Tree), the Roost (one domed mushroom per bug, with its bug perched on the cap, or a silhouette if it's locked) and the Records board.
- **The Bestiary** (`LECTERN` in `design/src/big.js`): a fat leather book open on a wooden lectern just right of Glim, with a candle stub whose flame flickers. It opens as a two-page spread on cream paper that turns with a real page flip (a fade on phones and with reduced motion), next to a leather index down the left with a little picture of every entry (bosses by their relic) that jumps straight to a page. Its art is in `BOOK` in `design/src/ui.js`: tiling leather and paper, a stitched cover with brass corner caps, a red ribbon on the spine, inked page corners, a double-ruled specimen plate, ink pips for stats and tally marks for kills. Each creature's plate is live: it idles, flinches when poked, and can play its fall and get back up, and the facing page carries a crosshatched sepia margin sketch. Pages stay as silhouettes until you've met the creature. The Bestiary covers creatures only; weapons moved to the Glowworks.
- **The Glowworks** (`GLOWWORKS` in `design/src/big.js`, three frames): Glim's weapon bench on its own clearing east of the plaza, lit pale gold. A pegboard on two posts holds a moonlance, an acorn, a spark and a pinecone, a lantern hangs off the beam, and three jars of light on the bench glow in turn. Its panel is a workshop, not a book: a dark pegboard rack with every weapon hanging from a brass peg by family (a silhouette until found), a brass-framed test window that runs the real game in a sandboxed frame (`?demo`, no HUD, no sound, scratch storage), and a chalkboard of notes with a level-by-level table you can click to change the demo's level.
- **The Haven fills in a night at a time.** The first visit has only Glim, the Root Tree and the plaza. Then one thing arrives per night: Wick and the Records board (night 2), Shellby and the Market (3), Pell (4) and the Pond (5). The first boss clears the Old Road, with the relic garden and dawn lamps beside it, and the Roost grows once you have a second bug. Each arrival gets a toast and introduces itself with a "!". Props wait behind `show` keys in `design/src/hubwalk.js`; hidden props neither block nor glow.
- **Places that open later** start as paths into soft, feathered, slowly drifting mist with no hard edges, and so do the clearings nobody has moved into yet. When one opens, its mist lifts once and its prop swaps to the open version (the stall, the fixed jetty, the errand board). The Pond has no gate or fence: a broken jetty on the shore says it isn't ready yet, so nothing blocks you that you can't see. Every solid footprint should sit under something drawn.
- **The Haven remembers:** six plinths by the path each get that boss's relic when you first beat it, seven dark lamps down the road light one per dawn, and the Haven's dusk tint warms a little after your first dawn. These are drawn in `design/src/big.js` and placed in `design/src/hubwalk.js`.
- Every station sits on its own dirt clearing with its own coloured light, joined to the plaza by stepping stones. The space between stations is darker than the stations.
- The camera is 3x (2x on phones), follows your bug, and can glide to a station when a resident points at it. Entering opens with a circle of light growing from your bug. You can dash in the Haven; it does nothing but look nice.

## Root Tree

- One tree, growing up from First Light. **Light** (gold) is attacks, **Wing** (mint) is dashing and fireflies, **Root** (green) is survival and amber. Bridge nodes between neighbouring branches are small boosts that need both sides (Pack Bond, Lantern Bearers). Nothing on the tree unlocks a weapon or a bug anymore: weapons arrive in batches as you play, and the Moth and Beetle arrive on their own.
- Prefer nodes that change how a weapon family plays (a bounce, a lingering field, a strike that lands twice) or add a new mechanic over bigger numbers.
- Nodes are 34px round badges in the branch colour. Grown nodes are lit with a glow, nodes you can grow next have a coloured ring, and locked nodes are dimmed.

## Characters

- **Happy face:** when one of your attacks lands, your bug's eye squeezes into a `^` with a pink blush pixel under it for 0.4 seconds (`BUGS_JOY`). It doesn't show while you're blinking from a hit.
- Three bugs: the Firefly (steady), the Moth (fast, fragile) and the Beetle (slow, tough). The Moth arrives after your third night and the Beetle once you've beaten a boss.
- **Residents** (added 2026-11-25, each with their own pixel sprite and lines):
  - **Glim:** an old moth who built the Haven. Proud of it, a bit vain about it, warm but dry, and always "renovating". He gives the first-time tour and takes feedback for the maker.
  - **Shellby:** a snail who runs the Market, which was "opening any day now" for years until your second night. Brisk, a haggler and an incurable gossip whose gossip is real boss tips.
  - **Wick:** a young firefly with big round glasses who keeps the Records. An overexcited stat nerd.
  - **Pell:** a sleepy frog who fishes for reflected stars at the edge of the Pond and says one slow, odd thought at a time.
- Don't add more residents lightly. Each one needs a personality that shows in every line.
- **Story marker:** a resident with someone moving in, a place opening, or tonight's part of their story waiting shows a small cream speech bubble with three dots ("…") over their head, bobbing gently (`BUBBLE_DOTS`). It lifts higher when the gold pointer shows, so the two never overlap. Nothing else gets a marker over a head.
- **Object cues:** routine things to come back for are drawn on the object itself (`drawCue`, positions in `CUE_AT` as fractions of the prop): an amber glint on the Records board (badge amber to claim), a red and white float on the jetty line (casts waiting), a red price tag hanging off the Market roof (today's deal not seen yet) and a fresh note on the errand board (`CUE_FLOAT`, `CUE_TAG`, `CUE_NOTE`). The gold pointer hides while a cue shows.
- **Overheard lines:** scene dialogue is a cream box (#fff4d8, dark border, Jersey 20 at full resolution) with a tail, over whoever is speaking, drawn after the pixel buffer is blitted so the text stays crisp.
- **Residents move:** each resident is one prop per spot (`SPOTS` in hubwalk.js), and only tonight's spot shows. Pell has a sleeping pose (`PELL_SLEEP`). Taper is Wick's sprite with no glasses and a blue tail ramp; Thatch reuses the beetle.
- **Cosmetics** (Shellby's Market): hats are tiny sprites drawn at the bug's own pixel size with the same outline, sitting on the head's top row. Trails recolour the firefly ramp, its glow and the rope; flares recolour the ring burn. None of them ever change how the game plays.

## UI

- **Trophies** (`TROPHY` in `design/src/icons.js`): one cup per boss per difficulty. Normal is a silver cup on a wooden foot, Nightmare a gold cup with a red gem on a dark red foot, and one you haven't earned is a flat dark silhouette. The Stats list shows each boss's relic beside its cups and keeps unbeaten bosses as "???".

- Pixel 9-slice pieces (`design/src/ui.js`): flat dark slabs with corner brackets, chunky buttons with a hard bottom bevel that moves to the top when pressed, and a lantern-knob slider, toggle and key caps.
- Only add controls the game actually needs. Settings are Music, Sounds and Screen shake; the game already follows the device's reduce-motion setting.
- **Font: Jersey 20** (Google Fonts), picked on 2026-11-25. Its strokes are two pixels thick and its letters are plain, so labels read at a glance while it still looks chunky and pixel-drawn. Rejected: Pixelify Sans (quirky letter shapes) and DotGothic16 (one-pixel strokes look thin). Jersey 20's letters are small for their size, so body text is 20px, small text never below 18px, and headings around 40px. It has one weight; for emphasis use colour or size, not bold. Headings are uppercase with a hard drop shadow. Keep ligatures off.

## Writing

- Labels and descriptions are as short as possible: names of one or two words, descriptions of a few words, no em dashes.
- Say it once. If the screen already shows something (a highlight, a lit or dim state, a heading, a button label, a price), don't also put it in words: no hover or drag instructions, no legends for visible states, no subtitles that repeat the heading. See `design/UI_TEXT.md` for the rule, what stays, and the 2026-12-18 audit.
- Resident dialogue is the exception. It is written in full, natural sentences in the character's voice, never clipped or list-like, and each line says one thing.
