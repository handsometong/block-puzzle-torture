# Requirements

## Product requirements

1. Create a dark, humorous, tactile landing page inspired by https://blockpuzzletorture.io.
2. Include a hero with a wood puzzle tray, colorful living blocks, scissors, and a metal bin motif, plus a clear official-site CTA.
3. Explain the gameplay loop: place, do not rotate, fill every cell, cut from level 2+, and bin leftovers.
4. Include a playable-style interactive demonstration showing pieces placed into a board and leftovers sent to the bin.
5. Show progression through 4×4, 5×5, 6×6, 7×7 and endless stages.
6. Include a strategy section for scissors and bin order, guide/solution entry points, and FAQ coverage for price, mobile, save data, fullscreen, creator, and loading.
7. Make the layout responsive for desktop and mobile.
8. Link to the official site in navigation, hero and footer.
9. Provide a detailed README with visuals or visual-oriented documentation, the official URL, setup, structure, and interaction notes.
10. Commit the finished project to GitHub and make the repository public.

## Acceptance checks

- `GET /` returns the landing page.
- `GET /manus-routes.json` returns valid route JSON.
- Demo buttons update visible board/bin state without a page reload.
- The page remains readable at mobile widths and respects `prefers-reduced-motion`.
- README includes the official URL and enough context for a new contributor to run the project.
