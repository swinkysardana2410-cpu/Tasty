===============================================================
 TASTY — Your Complete Kitchen Companion
===============================================================

A client-side web app for discovering recipes, planning meals,
matching pantry ingredients to dinners, building smart grocery
lists, and cooking hands-free — all wrapped in an editorial,
magazine-style UI.

Built with vanilla HTML / CSS / JavaScript. Recipe data streamed
live from the free TheMealDB API. Zero build tools, zero backend,
zero npm install.

---------------------------------------------------------------
 WHAT'S INSIDE
---------------------------------------------------------------

SEARCH — 4 modes from one unified bar
  * Recipe        — local curated DB + live TheMealDB fallback.
                    Type any dish (Pad Thai, Tiramisu, etc.).
  * Meal Plan     — 6 curated multi-day plans:
                    weeknight dinners, meal prep, weekend brunch,
                    kids breakfast, lunch bowls, lunch meal prep.
  * Ingredient    — every recipe using one ingredient.
  * Pantry Match  — paste comma-separated pantry (e.g.
                    "chicken, rice, tomato"); recipes ranked by
                    how much of your pantry they use (3/5 score).

  + Diet filter: All / Veg / Non-Veg / Vegan
  + Live search (debounced), dynamic placeholder + chips per mode

RECIPE MODAL
  * Full-bleed hero image
  * Ingredients + step-by-step instructions from TheMealDB
  * Embedded YouTube video (with open-in-new-tab fallback)
  * Servings scaler (+/-) — auto-scales all measurements
  * Substitution popover on ingredients with swaps (⇄ icon)
  * Save (heart) button — persists in localStorage
  * "+ Add to Grocery" — deduplicates across recipes

SAVED VIEW
  * Personal recipe box, grid layout
  * One-click remove, count badge in nav

GROCERY LIST
  * Auto-grouped by aisle: Produce · Meat & Seafood ·
    Dairy & Eggs · Pantry · Beverages · Other
  * Checkboxes, per-item remove, clear-checked, clear-all
  * Deduplicates ingredients across multiple recipes

COOK MODE (full-screen)
  * Step-by-step with Prev / Next navigation
  * Auto-detects time hints ("10 minutes") -> tappable timer
    with beep alarm at zero
  * Screen stays awake via Wake Lock API (supported browsers)
  * Large readable typography

DESIGN & UX
  * Editorial forest-green + copper palette
  * Playfair Display + Inter typography
  * Dark mode toggle (moon / sun), persists
  * Responsive down to mobile
  * Sticky top nav: Discover · Saved · Grocery

---------------------------------------------------------------
 TECH STACK
---------------------------------------------------------------

  * HTML5 + CSS3 (CSS custom properties, grid, flex)
  * Vanilla JavaScript (no framework, no bundler)
  * localStorage for persistence
  * TheMealDB public API — https://www.themealdb.com
  * YouTube (youtube-nocookie.com) for embedded videos
  * Wake Lock API for keep-screen-awake in Cook Mode

---------------------------------------------------------------
 PROJECT STRUCTURE
---------------------------------------------------------------

  index.html    — layout, nav, modal + cook mode containers
  styles.css    — palette, responsive layout, dark mode, modal
  app.js        — state, search, modal, cook mode, grocery,
                  saved recipes, substitutions, dark mode
  recipes.js    — curated local database (categories + plans)
  README.txt    — this file

---------------------------------------------------------------
 RUN IT LOCALLY
---------------------------------------------------------------

Option A — open the file directly (limited):
  Double-click index.html. Most features work, but YouTube
  embeds may fail from file:// origin.

Option B — local HTTP server (recommended):

  Python:
    cd /path/to/Tasty
    python -m http.server 8000

  Node:
    npx serve -l 8000

Then visit:  http://localhost:8000

---------------------------------------------------------------
 SHARE WITH FRIENDS (ngrok)
---------------------------------------------------------------

Make your local copy reachable from any device, anywhere:

  1. Install ngrok:         winget install ngrok
     (or download from https://ngrok.com/download)

  2. Add your authtoken (one time):
       ngrok config add-authtoken <YOUR_TOKEN>

  3. Terminal 1 — start the server (see above)
     Terminal 2 — tunnel it:
       ngrok http 8000

  4. Share the https://xxxx.ngrok-free.app URL. Works on
     cellular, different networks, any browser.

---------------------------------------------------------------
 NOTES & LIMITS
---------------------------------------------------------------

  * TheMealDB is free and requires no API key (dev key "1").
    Rate limits are generous for personal use.
  * Saved recipes + grocery list are per-device (localStorage).
    No sync across devices.
  * Meal plans are hand-curated in recipes.js; TheMealDB has
    no meal-plan endpoint.
  * All cooking times, difficulties, ratings, and diet tags in
    the local DB are editorial estimates.

---------------------------------------------------------------
 CREDITS
---------------------------------------------------------------

  Recipe data, photography, and instructional videos courtesy
  of TheMealDB (https://www.themealdb.com).
  Everything else: handcrafted with vanilla web tech.
