# Tasks – Simple Browser Arcade Game

Based on: `02-spec-simple-browser-game.md`

## Relevant Files

- `index.html` – Main HTML page with layout, title, instructions, and game container.
- `styles.css` – Styling for layout, game area, player, items, and text.
- `game.js` – Core game logic: state, game loop, input handling, spawning, collisions, scoring, and lifecycle.
- `assets/` (optional) – Icons/sprites and sound files used by the game.

## Tasks

### [x] 1.0 Set up basic game page and layout

#### 1.0 Demo Criteria

- Open the local game URL in a supported desktop browser.
- See a page with a clear game title, short instructions, and a visible `Start Game` button.
- See an empty game area box on the page (no gameplay yet).

#### 1.0 Proof Artifact(s)

- Screenshot of the initial page showing title, instructions, and `Start Game` button.
- Local dev server command and URL (e.g., `http://localhost:xxxx`) noted in a short snippet.

#### 1.0 Tasks
 
- [x] Create basic project structure (`index.html`, `styles.css`, `game.js`, optional `assets/` folder).
- [x] Implement base HTML layout with:
  - Game title.
  - Short instructions text.
  - `Start Game` button.
  - Empty game area container with visible border.
- [x] Add minimal CSS to:
  - Center or reasonably position the game area.
  - Make text readable with clear colors.
  - Size the game area appropriately for desktop.
- [x] Add a simple local dev server script/command (or document how to run via a static server). For example: `python -m http.server 8000`.

---

### [x] 2.0 Implement core keyboard-controlled movement and rendering loop

#### 2.0 Demo Criteria

- From the initial page, click `Start Game` (or equivalent) to enter gameplay state.
- A player character is visible in the game area.
- Pressing left/right arrow keys moves the player smoothly within the bounds of the game area.
- The game area updates via a continuous render/update loop (no items falling yet).

#### 2.0 Proof Artifact(s)

- Short screen capture or GIF showing the player moving left/right.
- Snippet or note confirming use of a game loop mechanism (e.g., `requestAnimationFrame`).

#### 2.0 Tasks
 
- [x] Initialize basic game state structure in `game.js` (player position, game status flags).
- [x] Wire `Start Game` button to a function that transitions from idle state to gameplay state.
- [x] Render a player character in the game area (e.g., div or canvas sprite) at the bottom of the screen.
- [x] Implement keyboard input handling for left/right arrow keys.
- [x] Constrain player movement within the horizontal bounds of the game area.
- [x] Implement a continuous game loop (e.g., `requestAnimationFrame`) that updates and re-renders the player position.
- [x] Ensure the page focuses the correct element so keyboard input works reliably when the game starts.

---

### [x] 3.0 Add falling items, collisions, and scoring

#### 3.0 Demo Criteria

- During gameplay, items spawn from the top of the game area and fall downward.
- Collisions between the player and relevant items are detected.
- On a successful collision (e.g., catching a “good” item), the score increases.
- The current score is visible in the UI and updates in real time.

#### 3.0 Proof Artifact(s)

- Short screen capture or GIF showing items spawning, falling, and being collected.
- Screenshot of the in-game score label changing as items are collected.

#### 3.0 Tasks
 
- [ ] Define data structures for falling items (position, speed, type, active flag).
- [ ] Implement an item spawn system that periodically creates new items at random horizontal positions at the top of the game area.
- [ ] In the game loop, update item positions each frame to move them downward.
- [ ] Remove items that leave the bottom of the game area.
- [ ] Implement collision detection between the player and falling items.
- [ ] Define at least one “good” item type that increases score on collision.
- [ ] Add a score variable to game state and increment it on successful collisions.
- [ ] Render the current score in the UI and update it as the score changes.

---

### [~] 4.0 Implement difficulty progression and run lifecycle (start/end/restart)

#### 4.0 Demo Criteria

- Starting a run activates a **time-limited session** (e.g., ~60–120 seconds).
- As time passes, item spawn rate and/or falling speed clearly increase.
- When the run ends (timer completion), gameplay stops and an end-of-run state is shown with the final score.
- A `Play Again` (or equivalent) control allows starting a new run without reloading the page.

#### 4.0 Proof Artifact(s)

- Short screen capture or GIF showing difficulty increasing over time.
- Screen capture showing the end-of-run view with final score and the ability to start a new run.

#### 4.0 Tasks
 
- [ ] Add a run timer to game state and display remaining time (or elapsed time) in the UI.
- [ ] Start the timer when gameplay begins and update it each frame or on a fixed interval.
- [ ] Implement difficulty scaling over time (e.g., increasing item spawn rate and/or fall speed based on elapsed time).
- [ ] Detect when the run duration has been reached and transition into an end-of-run state.
- [ ] In the end-of-run state, stop spawning/updating items and freeze player control.
- [ ] Display an end-of-run view with final score and a short, friendly message.
- [ ] Add a `Play Again` control that resets game state (score, timer, items, player position) and starts a new run without reloading the page.

---

### [ ] 5.0 Polish visuals, basic sound effects, and basic accessibility

#### 5.0 Demo Criteria

- Player and items use simple but recognizable icons/sprites or visually distinct shapes (not just unstyled boxes).
- Basic sound effects play on key game events (e.g., successful catch, timer end), or there is a documented simple way to toggle sound.
- Text (title, instructions, score) is clearly readable with reasonable color contrast.

#### 5.0 Proof Artifact(s)

- Screenshot of the game during play, showing final visual styling.
- Short screen capture or audio clip verifying sound effects trigger on events.

#### 5.0 Tasks
 
- [ ] Refine visuals for player and items:
  - Use simple icons/sprites or styled shapes with distinct colors.
  - Ensure good visual contrast between player, items, and background.
- [ ] Add basic sound effects for key events (e.g., successful item catch, end of run).
- [ ] Load sound assets in a way that doesn’t block gameplay (e.g., pre-load or lazy-load as appropriate).
- [ ] Optionally provide a simple mute/unmute mechanism (button or keyboard toggle).
- [ ] Adjust typography and spacing to keep text (title, instructions, score, timer) clearly readable.

---

### [ ] 6.0 Final QA, browser checks, and demo preparation

#### 6.0 Demo Criteria

- Game is manually tested in latest desktop Chrome, Edge, and Firefox.
- A simple demo script/checklist is documented (steps to start the game, show gameplay, show end-of-run, and replay).
- Any known limitations or minor issues are documented.

#### 6.0 Proof Artifact(s)

- Notes or short table summarizing test runs in each browser (pass/fail + comments).
- Final demo script/checklist as a short Markdown section.

#### 6.0 Tasks

TBD
