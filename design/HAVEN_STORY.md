# The Haven's story (pitch, not built yet)

The Haven stops being a place with notifications and becomes a place where people live. Every night you come home, each resident has exactly one new thing to say, and what they say depends on where their own story is, what you just did out there, and who else is around. Nothing refreshes until you fly another run, so walking out to the menu and back gets you the same Haven you left.

## 1. How it runs

### A "night" is one run

The Haven's dialogue state rolls once, the first time you enter the Haven after a run ends (keyed to `save.stats.runs`). Until the next run finishes, every visit sees the same night: the same greeting waiting with each resident, the same overheard scene, the same positions. Going to the menu and back changes nothing.

### One greeting per resident per night

The first time you talk to someone tonight, they open with one line (or a short exchange of two to four lines), then the usual menu. Talk to them again the same night and they go straight to the menu with a short "back again" line. The greeting is picked in this order:

1. **Arrivals.** The existing move-in introductions (Wick, Shellby, Pell, the Pond, the Road, the Roost). These always win.
2. **Story beat.** The next beat of that resident's arc, if its conditions are met. Beats never expire, they wait for you.
3. **Reaction.** Something that happened in the run you just played (the hidden interactions, section 3). The most specific one wins.
4. **Ambient.** A one-off line about life in the Haven, played once each, reshuffled only after the whole pool is used.

### Pacing rules

| Rule | Number |
|---|---|
| Story beats across all residents per night | 2 at most |
| Nights between two beats from the same resident | 2 at least |
| Overheard scenes | From night 6. About 1 in 3 nights, never two nights running, and one is forced if 4 nights pass without one |
| Scenes per night | 1 at most |
| Reactions per resident per night | 1 (it's their greeting) |
| Repeat lines | Ambient pools recycle only after every line has played. Story beats, reactions and scenes play once, ever |

With those numbers a player who comes back after every run hears 4 new greetings a night, about 1 story beat every night on average, and an overheard scene every 3 nights. The full story takes roughly 35 to 50 nights, and the later beats are also gated on dawns and bosses, so it follows your progress instead of just your play count.

### What happens to the "!"

The "!" goes away for anything routine. Those move onto the objects themselves, where they quietly say "something's here" without pretending a resident has news:

| Today | Becomes |
|---|---|
| Wick: badge amber to claim | A small amber glint on the Records board |
| Pell: fresh casts waiting | The float on the jetty bobs and ripples |
| Shellby: today's deal | A little red price tag hangs off the Market sign |
| Road board: errands to claim | A fresh paper note pinned to the board |

Residents only get a small "…" speech bubble when a story beat or an arrival is waiting for them. Reactions and ambient lines get no marker at all, so they feel like something you stumbled into. (Open question: no marker at all, even for story beats, is also an option.)

### Overheard scenes

On a scene night, two residents (sometimes three or all four) are standing together somewhere other than their usual spots: Glim leaning on the Market counter, Wick sitting on the jetty next to Pell, everyone in the plaza on a big night. When you walk within a few tiles, their lines play as speech bubbles above their heads, one at a time, without stopping you. You can stand and listen or walk off. Leaving the Haven mid-scene saves where it got to, and the rest plays when you come back the same night. Once it ends, it's done, and they wander back to their spots the next night.

Some quiet nights also move a single resident without a scene: Pell asleep with his hat over his eyes, Wick at the gate (this already exists for a new best), Shellby out sweeping the plaza. These are just looks, rolled with the night.

### What gets saved

- `save.dlg = { night, heard: {lineId: 1}, tonight: {glim, shellby, wick, pell, scene}, lastBeat: {who: night}, sceneAt }`
- Each run record (`save.runs[0]`) gains a small `ev` log of what happened, so reactions can read it the next night: which weapons evolved, Lantern boons lit, shrine spins paid for, nightjars beaten and fireflies freed, fireflies the Maw ate, what killed you (enemy kind or boss), most damage by weapon, badges earned that run, and whether it was a daily, Nightmare or endless run.

## 2. The stories

All four arcs point at the same missing person from different directions, and none of them knows the whole thing. That's the spine.

### The spine: Taper

Before the Haven had walls, a firefly named Taper flew out into the meadow to bring the lost ones home. She never came back. Glim sent her. Wick is her little brother. Pell knows something about her that nobody else does. Shellby has heard a rumour she doesn't believe. Each resident's story is about what Taper's absence did to them, and the last act brings her home, through something you do in a run.

### Glim, "The Ledger"

What we already know: he built the Haven, he forgets faces but never a name he's written down, he's "had three names", and he's always renovating.

The pitch is that Glim keeps a ledger of every light that ever flew out of here, and most of the names have a line through them. He built the Haven, the shrines and the lamps because he got tired of writing lines. He isn't vain about his work, he's terrified of it not being enough, and the dry jokes are how he stays upright.

| Beat | When | What happens |
|---|---|---|
| G1 | Night 3+ | He mentions the ledger. "Everyone who's ever flown out of here is in it." You ask how many, and he changes the subject to gutters. |
| G2 | First boss beaten, or first Lantern boon | "Those stone lanterns out in the meadow? I carved those. A long time ago, for lights that needed somewhere to rest." |
| G3 | Night 10+ and 2 bosses | The three names. Each light he guided called him something different. The first one called him Lamplighter. He liked that one best. |
| G4 | First dawn | He lights the first lamp on the road and admits you're the first light to come home in "a long time", and he won't say how long. |
| G5 | Scene with Pell (see scenes) | They talk about the one name in the ledger with no line through it. |
| G6 | After Wick's W3 | He tells you he sent Taper out. She asked to go, he let her, and he built the Haven afterwards so the next one would have somewhere to come back to. "You're the next one. I'm sorry. And I'm not." |
| G7 | Taper comes home | He draws a line under the whole list and writes your name below it, "in the good ink". |

Epilogue: the flickering lamp by the bench (his long-running joke) finally gets fixed. "Turns out it wasn't character. It was a loose wick. Don't tell Wick." The lamp stops flickering in the Haven from then on. Reward: the Lamplighter flare colour.

### Wick, "Counting Nights"

What we already know: a young firefly with big glasses who counts everything and loves the bad runs most.

The pitch is that Wick doesn't count because he loves numbers, he counts because his sister flew out one night and he's been counting the nights since, and if he ever stops it means he's given up. The cheerfulness is real, it's just stacked on top of that.

| Beat | When | What happens |
|---|---|---|
| W1 | Night 4+ | He shows you a second column on his board, the Home Count: every firefly you've ever rescued, as a lifetime number. "These are my favourite numbers. Don't tell the others." |
| W2 | First nightjar beaten and its firefly freed, or 100 lifetime rescues | He goes quiet for once. Nightjars took someone once. He doesn't say who and goes back to exclamation marks a line later. |
| W3 | 40 rescued in one run (Full Flight), or 300 lifetime | Taper. The real number at the top of his board isn't a score, it's how many nights she's been gone, and it's in the thousands. |
| W4 | After the Pell and Wick scene | Hope, which is worse. He asks you to keep an eye out for a firefly "who glows a little blue at the tail". This unlocks the Taper run. |
| W5 | Taper comes home | He stops counting nights and starts a new column: "Nights since Taper came home: 1." |

Reward: Taper's Blue, a trail colour.

### Shellby, "Unpacking"

What we already know: the Market was "opening any day now" for years, she trades in gossip, a very patient beetle makes most of her stock and she's not allowed to name him.

The pitch is that Shellby used to be the Travelling Market, carrying her stall on her back across the whole meadow with a beetle named Thatch, until the night closed the paths and she crawled into the Haven to wait it out. She never opened because opening meant admitting she wasn't leaving again. She's still wearing the packing straps. Her gossip is all second-hand from moths now, which is why she asks you to bring some back.

| Beat | When | What happens |
|---|---|---|
| S1 | Market open, night 5+ | You notice she's still got packing straps on her shell. She says they're a fashion choice. They aren't. |
| S2 | Beat the Weaver, or night 9+ | The Travelling Market. The north path was hers, until it got webbed over. "You cleared that? ...Huh. Huh." |
| S3 | First run as the Beetle, after S2 | She mistakes you for Thatch for a second and is very flustered about it. The patient beetle is her old route partner, who won't come into the Haven because "Havens are for people who've stopped". |
| S4 | 3 bosses beaten | The rumour: a moth swears it saw a blue light way out past the Old Road. She doesn't believe it, which is why she tells you instead of Wick. (This feeds Pell's P4 and the Wick scene.) |
| S5 | 4 bosses beaten | She's thinking of packing up again and asks you straight out. Two answers ("Go, the meadow misses you" or "Stay, the Haven needs its gossip"), both land in the same place, she just quotes you back differently later. |
| S6 | All six bosses, or after Taper | Thatch turns up at the Market for one night (the Beetle sprite, standing very still). The straps come off. "I unpacked. Don't make it a whole thing." |

Reward: the Travelling Pack hat, made by Thatch, at the Market for free.

### Pell, "The Stars That Don't Fall"

What we already know: fishes for stars in the pond and lets them go, few words, odd thoughts that land later, and "every night ends, it's still nice to be there when it happens".

The pitch is that the stars in the pond aren't reflections. When a light goes out somewhere in the meadow, a star comes down into the water, and Pell catches them so they aren't alone in the cold before he lets them back up. He's done it for longer than the Haven has existed. He's waiting for one specific star, the one that never fell, and he's never told anyone, because hope is heavy to hand to someone else.

| Beat | When | What happens |
|---|---|---|
| P1 | Pond open, night 6+ | "They're not reflections. They come down. Mind your feet." Nothing else. |
| P2 | First Starstorm evolution, or night 10+ | "Lot of stars fell last night. None landed in the pond. ...Were those yours? Good." Then he explains what it means when one does land. |
| P3 | A run where the Maw ate fireflies or you died with 20+ in your trail | He counts too, quieter than Wick. He knows which ones came down. He won't tell you the number. |
| P4 | One constellation finished, 3 dawns, and Shellby's S4 heard | The one star that never fell. "So she's still lit. Somewhere." He tells you because you're the one who goes out there. |
| P5 | Scene with Wick | He tells Wick (see scenes). |
| P6 | Taper comes home | A fourth constellation shows up in the pond, The Firefly. "Huh. Never seen that one before. ...I think it's for her." |

Pell's own quiet thread runs underneath: every few nights he says he's waiting for something and doesn't know what. After Taper comes home: "Oh. That was it." Reward: The Firefly constellation (fishing content) and a Bluebell flare.

### The Taper run (the hidden in-run interaction)

Once W4 and G6 have both been heard, a normal (non-daily, so the daily stays fair) run can spawn one special stray firefly after the first boss falls, with a blue tail. Rescue her and keep her in your trail to the end of the run, win or lose: don't spend her at a shrine (she's always last in the queue to be spent, so paying for a spin is a real choice), don't let a nightjar keep her, don't let the Maw eat her. If you lose her, Wick and Pell react the next night ("you were SO close") and she shows up again on a later run. If she makes it home, the next night is the big one: a four-person scene in the plaza, then every resident's final beat over the following nights.

After that, Taper lives in the Haven as a fifth resident, sitting with Pell at the pond, with a short ambient pool of her own (she doesn't remember much about where she was, and that's left a little open).

## 3. Hidden interactions (reactions to what you did)

These are one-shot lines that fire the night after the event, in the reacting resident's greeting slot. The pitch includes about 40 of these. A sample:

| You did this in a run | Who reacts | The gist |
|---|---|---|
| Evolved Spark Shot into Starstorm | Pell | Saw stars fall all night and none landed. Feeds P2. |
| Evolved Moon Guard into Harvest Moon | Glim | Moths steer by the moon, and he got lost twice watching yours. |
| Evolved Pulse into Supernova | Wick | The board shook. He has a seismograph now. He made it last night. |
| Evolved Chain Zap into Thunderhead | Shellby | It rained on her awning all night and the forecast was clear. |
| Evolved Fireflies into The Swarm | Wick | Seven fireflies at once, more than live in the whole Haven, and a quiet beat after that. |
| Evolved Chill Aura into Deep Freeze | Pell | The pond froze for a breath. The stars didn't mind. |
| Evolved Boomerang Thorn into Razor Wind | Shellby | It blew her sign clean off, she's billing you. |
| Evolved Spore Trail into Full Bloom | Glim | The mushrooms by the roots doubled overnight and he's taking credit. |
| Evolved 3 weapons in one run | Wick | A whole page for one run. |
| Lit a Lantern boon | Glim | His shrines still work. Feeds G2. |
| Three moons at a shrine | Pell | Lost ones came home. He saw them land on the water and then not stay. |
| Paid fireflies for a spin | Wick | Gently asks where they go. Pell answers in a later scene (they come here). |
| Freed a firefly from a nightjar | Wick | Feeds W2. |
| The Maw ate fireflies off your trail | Wick, then Pell | Wick is angry for once. Pell feeds P3. |
| Killed by a specific boss | Shellby | Gossip about that boss, tailored to what got you. |
| Killed by the Shade | Pell | Your own shadow is hardest to outrun because it knows where you've been. |
| Killed in under 2 minutes | Shellby | The existing tease, kept. |
| Beat a boss without being hit | Glim | Writes it in the ledger margin. "I don't do that." |
| First dawn | Everyone | Each says something about it, and the first-dawn scene plays. |
| First Nightmare run | Glim | Worried, and pretending he isn't. |
| First run as the Moth | Glim | A moth! He has opinions about your wing technique. |
| First run as the Beetle | Shellby | Feeds S3. |
| Played the daily | Shellby | Everyone flew the same night, so the gossip writes itself. |
| 5 minutes into the endless night | Pell | You stayed out after the night ended. He does that too. |
| Zero fireflies rescued | Wick | His Home Count didn't move and he's being very brave about it. |
| New best score | Wick | Kept as is, he waits at the gate. |
| Wearing a new hat from the Market | Shellby | One compliment per item, all different. |
| Wearing a Pond keepsake | Pell | He recognises the stars in it. |
| Grew your first weapon on the Root Tree | Glim | Pride, badly hidden. |

## 4. Overheard scenes

About 20 in the pitch. Most are just life, some move the story. A sample:

- **Glim and Shellby: The Counter.** Who built the counter. It turns out Glim built it, Thatch rebuilt it, and both of them are lying about it a little. (Night 6+)
- **Wick and Pell: Counting the Pond.** Wick tries to count the stars in the water. Pell tells him he'll lose count when they go back up. Wick asks where they go. (Night 7+)
- **Shellby and Wick: Exchange Rate.** Shellby tries to trade gossip for numbers. Wick hands over every number he has. She regrets it immediately. (Night 8+)
- **Glim and Wick: The Lines.** Wick asks why the ledger has so many crossed-out names. Glim says ink is expensive. Wick doesn't buy it. (After G3, story)
- **Pell and Glim: The One Without a Line.** Late at the pond, they talk about the name with no line through it. You only catch the end. (After G4 and P2, story, this is G5)
- **Pell and Wick: She's Still Up There.** Pell tells Wick the star never fell. Wick doesn't say anything with an exclamation mark for the whole scene. (After P4, story, this is P5 and unlocks W4)
- **Shellby and Pell: What Would You Sell.** The callback to Pell's "I'd sell quiet" line. She's worked out a price. (Night 10+)
- **Where Do They Go.** Pell explains to Wick that fireflies spent at a shrine come home to the pond, which is why they come out to play when you sit with Pell. (After a paid spin reaction)
- **Everyone: First Dawn.** The whole Haven in the plaza for your first dawn. Shellby brought snacks she's charging for.
- **Everyone: Six Plinths.** All six relics in, and Glim makes a speech nobody wanted.
- **Everyone: Taper's First Night.** The big one.

## 5. Size of the job

Roughly 450 lines of new dialogue: about 7 story beats, 12 reactions and 15 ambient lines per resident, around 20 scenes, plus Taper's small pool. On the code side: the per-night dialogue roll and save, the run event log, the scene system (residents moving to a spot, speech bubbles above heads), the "…" marker replacing "!", the routine cues on objects, the Taper stray in runs, Thatch's one-night cameo, and four story rewards (two cosmetics, a hat, a constellation). New art: Taper (a Wick variant without glasses, blue tail), a sleeping Pell, the object cues. Everything else reuses existing sprites.
