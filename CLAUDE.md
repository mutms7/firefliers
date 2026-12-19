# Firefliers 2.0

A one-file browser game (`index.html`). Live at https://firefliers.vercel.app.

- **Art:** before drawing, restyling or adding any visual (sprites, tiles, icons, UI, hub), read `design/ART_DIRECTION.md` and follow it. Reuse the sprite helpers rather than drawing vector shapes.
- **UI text:** before writing any on-screen text, read `design/UI_TEXT.md`. Don't add helper text that repeats what the screen already shows (hover or drag instructions, captions for lit and dim states, subtitles that echo the heading). William asked for all of it gone on 2026-12-18.
- **Design sources:** `design/src/` holds the hub, Root Tree, icon, projectile and UI-kit art. `python design/src/build.py` (run from the repo root) rebuilds `design/the-hollow.html`.
- **Testing:** `.claude/bot.js` runs simulated games (it mutes the game). Keep test runs silent.
- **Player count:** test traffic must never reach William's player counter (asked 2026-12-19). Test on localhost, which never counts. When you have to open the live site in a browser, open it as `https://firefliers.vercel.app/?nocount` first, which turns counting off for that browser for good. Automated browsers (`navigator.webdriver`) are skipped on their own. Never call `/api/players` yourself, and never write its stats key into a file, commit or message.
- **Shipping:** always commit and deploy finished changes without asking first (standing instruction from William, 2026-12-03). Check the change in the local preview, fetch and rebase onto `origin/main` if it has moved, commit to `main` under William's git identity with no Claude attribution, and push. Vercel builds production from the push. Then confirm the production build is Ready and the live site serves the new code.
