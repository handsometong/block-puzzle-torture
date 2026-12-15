# Architecture & Design

## Product shape

Block Puzzle Torture is a static, responsive landing page and guide hub. It uses a zero-dependency Node HTTP server for local preview and serves a single-page experience from the project root. The interaction layer is intentionally lightweight: the demo board uses DOM state and pointer events rather than a game engine, keeping the page quick to inspect and easy to publish as static output.

## Design direction

- **Design movement:** Neo-arcade editorial — a collision between a dark game UI, tactile tabletop materials, and playful internet-horror humor.
- **Core principles:** Make the puzzle feel physical; keep the joke visible in every label; pair dense information with generous breathing room; turn the primary CTA into an invitation to play rather than a generic signup.
- **Color philosophy:** Near-black ink and warm paper create the tabletop, with acid chartreuse as the ownable brand signal. Coral, cobalt and butter yellow are reserved for living blocks so the “friendly” pieces feel slightly too loud against the dark room.
- **Layout paradigm:** A staggered vertical narrative: the hero is a tilted workbench, the guide cards break out into a loose field, and the progression track cuts across the page like a measuring tape.
- **Signature elements:** lime corner brackets, grainy paper panels, and expressive block faces built from CSS shapes.
- **Interaction philosophy:** Every interaction should feel like handling a toy: press, drag, fill, toss. Feedback is immediate, visual and slightly mischievous.
- **Animation:** Slow ambient rotation on the hero pieces, springy board placement, gentle scanline movement, and reduced-motion fallbacks. No continuous motion is essential to understanding.
- **Typography system:** Space Grotesk for display and UI labels, IBM Plex Mono for metadata and labels. Headlines use tight tracking and intentional line breaks; body copy stays compact and conversational.
- **Brand essence:** A browser puzzle guide for players who like their cozy tabletop games with a tiny ethical dilemma. Personality: tactile, mischievous, precise.
- **Brand voice:** Headlines sound like a dare; microcopy sounds like a helpful accomplice. Example lines: “Fill the tray. Betray the leftovers.” / “The blocks are alive. The solution is not kind.”
- **Wordmark & logo:** A compact tray outline with one lime “living” square peeking over the top edge; the wordmark is set beside it like a stamped workshop label.
- **Signature brand color:** `#d7ff3f` — Torture Lime.

## Technical structure

- `index.html`: semantic page sections, navigation, accessible buttons, FAQ details, and the interactive demo markup.
- `styles.css`: responsive layout, CSS illustration, color tokens, grain overlays, and reduced-motion handling.
- `script.js`: menu toggle, demo board placement/bin interactions, progress meters, and current-year footer.
- `server.js`: dependency-free static server with SPA fallback and correct MIME types.
- `manus-routes.json`: explicit route manifest for the Webdev runtime.
- `README.md`: product overview, feature map, interaction notes, and deployment instructions.

## Delivery

The project is static (`features.server` and `features.database` are not needed). Build output is copied to `dist/` by the lightweight build script. The public-facing official site is always linked as `https://blockpuzzletorture.io`.
