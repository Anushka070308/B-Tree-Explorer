# B-Tree Explorer — Original Website, Modular Source

This project was rebuilt by taking the user's original finalized `B-Tree_Explorer complete.html` source as the source of truth. The original page content, algorithms, interaction logic, walkthroughs, practice workspace, comparison tool, and SVG tree renderer are split into separate source files.

## Run
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open `index.html` with Live Server.
4. Keep the folder structure unchanged.

## Source map
- `index.html`: original navigation shell and script loading order.
- `assets/css/styles.css`: original full stylesheet, with only the agreed palette/glass styling changes and B-Tree explanation card styling.
- `assets/js/core.js`: original shared state, B-Tree insertion/splitting/search, BST functions, and SVG layout/drawing.
- `assets/js/pages/dashboard.js`: original dashboard content plus the requested short “What is a B-Tree?” explanation.
- `assets/js/pages/visualize.js`: original visualizer page UI.
- `assets/js/pages/learn.js`: original learning page and synchronized walkthrough UI.
- `assets/js/pages/practice.js`: original practice workspace UI.
- `assets/js/pages/compare.js`: original comparison page UI.
- `assets/js/tools/visualizer.js`: original insert/search/traversal/step controls.
- `assets/js/tools/walkthrough.js`: original synchronized code walkthrough behavior.
- `assets/js/tools/practice.js`: original practice interactions, split handling, checking, and scoring.
- `assets/js/tools/compare.js`: original B-Tree/BST comparison behavior.
- `assets/js/app.js`: original hash router and initialization.
- `pages/*.html`: direct entry links for each page, routed into the shared application.

## Important fidelity note
The website is a single-page application, so each page's actual content and behavior is implemented in its page renderer and tool scripts. The separate `pages/*.html` files are entry points; the navigation and shared state remain in the main app to preserve the original behavior.

## Appearance changes retained
- Background `#EAE2D6`
- Deep olive `#2E2910`
- Forest green `#2C5745`
- Burgundy `#4B1426` replacing orange
- Muted yellow `#EBE3A7`
- Slightly darker glassmorphic dashboard cards


## Complexity analysis page
- Open **Complexity** from the navigation (`#/complexity`).
- The chart animates on page entry and can be replayed.
- It compares illustrative logarithmic B-Tree growth with linear scanning, and summarizes search, insertion, deletion, traversal, and space complexity.
