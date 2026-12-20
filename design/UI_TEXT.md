# UI text: say it once

William's rule (2026-12-18): if the screen already shows something, don't also say it in words. Highlighting, lit and dim states, icons, button labels, headings, key caps and prices do the talking, and helper text only shows up when it tells the player something they couldn't see.

## What gets cut

- Instructions for an interaction the screen already makes obvious, like "Hover over a node to see what it does", "Drag or use WASD to look around", "Tap a node", "Choose one" under a row of cards, or "Pick something to try it on".
- Captions that put a visible state into words, like "Working this run" on a node that's already lit, a legend explaining that bright means on and dim means off, or "Won by beating X on Normal" under a trophy that's already lit.
- Subtitles that repeat the heading or the button next to them, like "Pay fireflies, spin for upgrades" above a button that says "Spin · 2 fireflies", "Your run picks up right where you left it" under "Welcome back", or "The night is over" under "Dawn breaks".
- Filler descriptions of a place or mode that say nothing specific, like "Grow the Root Tree, pick your bug and catch up with everyone" or "A short lesson on the basics" on a card called How to play.
- Counts that the picture already shows, like "5 working this run".

## What stays

- New information the player can't see anywhere else: costs, how to unlock something, why something is dim (Nightmare leaving a branch out), what a mode changes, the rules of the shrine, the time left before new errands, the daily's bug, what the feedback form sends.
- Tips on the game-over screen, the lesson, Bestiary pages and resident dialogue. Those are content, not labels.
- Screen-reader text (`aria-label`, the hidden node buttons in the Root Tree). People who can't see the highlight need the words, so keep them there and out of sight.
- Feedback when something is refused, like the toast when you tap a locked bug.

Before adding a line of helper text, cover it with your thumb and ask whether a player would miss anything. If the answer is no, leave it out.

## Audit, 2026-12-18

Every screen in `index.html` was read for this. Removed:

| Where | Text removed |
| --- | --- |
| Pause, Root Tree view | The hover card's status line ("Working this run", "Grown, but switched off", "Not grown yet. It costs N amber at the Haven") |
| Pause, Root Tree view | The footer help ("Hover over a node...", "Bright nodes are working this run, dim ones...") and the "N working this run" count |
| Haven, Root Tree | "Drag or use WASD to look around, and tap a node. Anything you grow can be switched off." and the "Tap a node." empty card |
| Haven arrival | "Walk with WASD, Space to dash, E to use" (and the touch version) under THE HAVEN |
| Level up | "Choose one" |
| Lantern Shrine | "Pay fireflies, spin for upgrades" |
| Lantern Gate | "Pick how you want to fly out tonight." (kept "You'll go as the X."), "The usual run. Last until dawn." on Night, "A short lesson on the basics." on How to play |
| Relic plinths | "Won by beating X on Normal" and "Beat X on Normal to win it" under each trophy |
| Records | "NAME's nights so far", and "You have N amber from badges waiting to be claimed." (the button now reads "Claim N amber") |
| Shellby's Market | "Pick something to try it on." |
| The Old Road | "Three errands, new every day. Whatever you do out there counts." (the footer already gives the time until new errands) |
| Menu and game over, Haven card | The generic fallbacks "Grow the Root Tree, pick your bug and catch up with everyone" and "Pick your bug and catch up with everyone" |
| Game over, after a win | "The last boss is down. Keep going into the endless night to see how far this build can carry you." |
| In-run banners | The second lines of Dawn breaks, The nightjar got away with her, Endless night and Welcome back |
| Haven toast | "Go and have a look." after "X is open" |

Looked at and kept, because each tells the player something new: the menu's lesson and Nightmare notes, the daily line, the continue line ("Starting a new run ends it"), locked bug cards, the shrine rules line, the game-over tips and score breakdown, "half again for the dawn", the Root Tree's Nightmare note, the Old Road footer, "Saved in this browser", the feedback note, the achievement and trophy toasts, and the Second Wind, shrine and blue-firefly banners.

## Upgrade text, 2026-12-20

Weapon cards used to mix a plain sentence at level 1 with stacks of figures afterwards (Spark Shot level 2 read "1 spark × 15 damage every 0.56s"). Now every card says, in words, the one or two things that get better at that level: "+1 spark · pierces 1 more enemy", "Bigger blast · more damage", "Regrows sooner · +1 splinter". A count stays a number when there's one more of something. Level 1 says what the weapon does in plain words, with a count at most ("2 scythes circle around you"). Boosts keep their single number (that number is the whole boost), and evolutions say how the weapon changes ("Fires 5 piercing sparks, much faster"). The exact numbers for every level live on the Glowworks chalkboard, for anyone who wants them. The table is `WLV` in `index.html`.

## Tutorial, 2026-12-20

The Next button lost its Enter keycap and reads Next tip, styled as a slightly brighter version of Skip tutorial. Clicking a tip (or Enter) skips its wait, so nobody has to sit through the reading time; Next tip shows as soon as a step is done, or after fifteen seconds stuck on one. The guard step uses a real boss (the Gloom) and the partner-boost step names the pairing outright ("the partner boost for Spark Shot is Haste").

## Unlocks, 2026-12-20

The green unlock line on the game-over screen is gone. When a night unlocks something, the Haven button there (and on the menu) flashes and says New unlocks!, and each new thing gets a full-screen reveal the next time you walk into the Haven: what kind of thing it is, its picture, its name, and one or two lines on what it does, which is new information the player can't see anywhere else.

## Nickname sharing, 2026-12-20

The "Share my nickname with the developer" checkbox is gone from the name box and the menu, and every nickname entered is now shared. The name box just says "Put in your nickname" (its placeholder), with no line about sharing, at William's request. Names from before this, including ones whose players had switched sharing off, are sent once on their next visit, with no toast.

## Glowworks text, 2026-12-20

Under the test window, a Lantern boon reads "Lantern-lit: ..." on its own line, a blank line below the level text, instead of repeating the boon's name. On the chalkboard, the evolution says "Partner Boost: [boost]" followed by what it does, without the "Pick it at level 6 while you have..." sentence. Boosts get a caption with their total at that level and the two weapons flying ("Big Heart ×5: Max health +125" over "Moon Guard and Pulse, level 4").
