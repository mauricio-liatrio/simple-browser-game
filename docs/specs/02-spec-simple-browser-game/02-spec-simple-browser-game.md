# Spec – Simple Browser Arcade Game

## 1. Overview

A very simple **arcade-style reflex browser game** for **kids (under 12)**, played in a **desktop browser** using **keyboard controls**. The game focuses on a quick, fun core loop with minimal UI and no persistence.

The player controls a character or cursor with the keyboard and reacts to on-screen prompts/objects. The goal is to enjoy short play sessions (under 2 minutes) with a visible score and gradually increasing difficulty. There is **no hard fail state**; the game is “play for fun” with an eventual end-of-run state, but the emphasis is not on losing.

Stack: **Plain HTML/CSS/JavaScript** (no framework).

## 2. Goals & Non-Goals

- **Goals**
  - Provide a **quick, kid-friendly reflex game** that runs in a desktop browser.
  - Keep each session **short (~< 2 minutes)** and easy to understand.
  - Use **keyboard input** only (e.g., arrows + space).
  - Offer **simple visuals** and **basic sound effects** to make it feel alive.
  - Be straightforward to run locally via a small dev server or `file://`.

- **Non-Goals**
  - No user accounts, login, or backend.
  - No cross-session persistence (no high scores stored).
  - No advanced accessibility beyond basic readability and clear colors.
  - No mobile optimization, though the game may still run on mobile by accident.
  - No social/sharing features.

## 3. Target Users & Platform

- **Primary users**: Kids under 12; must be easy to understand quickly.
- **Devices**: Desktop browsers.
- **Browsers**: Latest **Chrome/Edge/Firefox** (desktop only).
- **Input method**: Keyboard only.

## 4. Game Concept

### 4.1 Core Idea

A **keyboard-based reflex game**. Example concept (can be used as default if you don’t choose another later):

> A character at the bottom of the screen must dodge falling obstacles or catch “good” items using the arrow keys. Items fall from the top, and the player moves left/right. Score increases on successful actions, and difficulty ramps up over time.

The spec is written so that the implementation can pick any theming (e.g., “catch the stars, avoid the bombs”) as long as the following mechanical constraints hold:

- Player moves with **arrow keys** (left/right, optionally up/down).
- A continuous stream of objects appears from the top.
- Player reacts quickly to avoid or collect.
- Score increments for good outcomes.
- Difficulty increases over time (e.g., falling speed or spawn rate).
- Game ends after a set time limit or after a soft “end condition” (e.g., timer runs out), but there is no harsh “game over” screen required.

## 5. Core Mechanics & Rules

### 5.1 Controls

- **Left arrow**: Move player left.
- **Right arrow**: Move player right.
- Optionally:
  - **Up arrow / Space**: Jump or perform a simple action (if needed by final theme).

### 5.2 Game Loop

1. When the player presses **Start** (e.g., a button labeled `Start Game` or pressing `Space` on the home screen):
   - Timer (up to ~60–120 seconds) starts.
   - Obstacles/items begin spawning at the top.
   - Player can move with the keyboard.

2. **Each frame** (via `requestAnimationFrame` or a fixed timer):
   - Update positions of falling items.
   - Detect collisions between player and items.
   - Update score on relevant collisions.
   - Remove items that leave the screen.

3. **Difficulty progression**:
   - Over time (e.g., every 10 seconds), increase one or both:
     - Spawn rate of items.
     - Falling speed.

4. **End of run**:
   - The game ends when **time runs out** (primary end condition).
   - Optionally, display a very soft “You’re done!” message with the final score.
   - Since you selected “purely for fun – no clear fail state,” we avoid harsh “Game Over” messaging.

### 5.3 Scoring

- **Score type**: Numeric score displayed **during play**.
- **Increments**:
  - +N points per “good” collision (e.g., catching a star).
  - 0 points for neutral outcomes.
- **No persistence**: Score resets to 0 on each new play session.
- **Display**:
  - Fixed score label at the top of the game area (e.g., `Score: 0`).

## 6. UI / UX Requirements

### 6.1 Screens

- **Home / Idle screen**
  - Game title.
  - Very short instruction text (e.g., “Use ← → to move. Catch stars, avoid bombs.”).
  - `Start Game` button.

- **Gameplay screen**
  - Same page; we simply reveal the game area and hide instructions.
  - Elements:
    - Game area (e.g., a rectangle with a visible border).
    - Player character shape (simple sprite or colored rectangle).
    - Falling items (icons/shapes).
    - Current score (top area).
    - Remaining time (optional simple countdown text).

- **End-of-run state**
  - On end (timer finishes), overlay or section displays:
    - Final score.
    - `Play Again` button.

### 6.2 Visual Style

- **Overall**: Simple, kid-friendly look.
- **Complexity**: Slightly more polished than raw shapes:
  - Use icons or simple sprite-like images for player and items.
  - Basic background color or simple gradient.
- **Accessibility level** (Basic):
  - Readable text (sufficient size and contrast).
  - Clearly distinguishable colors for player vs items.

### 6.3 Audio

- **Basic sound effects only**:
  - One sound for successful catch / action.
  - Optional sound for an “oops” event or timer end.
- **No background music** required for v1.
- Provide a simple mute toggle (optional but nice-to-have if easy).

## 7. Technical Requirements

### 7.1 Technology Stack

- **Frontend only**:
  - HTML5, CSS, and vanilla JavaScript (no framework, no bundler required).
- **Game rendering**:
  - Either `<canvas>` or absolutely positioned DOM elements inside a fixed container.
  - Choice left to implementation, but must support smooth movement.

### 7.2 Performance

- Should feel **smooth on a modern desktop** in one of the latest desktop browsers.
- Target **60 FPS** where feasible.
- Avoid heavy images or unnecessary DOM nodes.

### 7.3 Browser Support

- Officially support:
  - Latest desktop **Chrome**, **Edge**, and **Firefox**.
- Degrade gracefully or be unspecified on other browsers.

### 7.4 Accessibility

- **Basic only**:
  - Text labels for instructions and score.
  - Colors that are reasonably distinct.
  - Clear focus on keyboard control (the main body should capture keyboard events reliably once the game starts).

## 8. Non-Functional & Operational

- **Hosting**: Designed primarily for **local development** (e.g., run via a simple static server like `python -m http.server` or an npm dev server). Future static hosting (GitHub Pages/Netlify/etc.) should work without changes.
- **Configuration**: All configuration (e.g., speeds, spawn rates, game duration) can be hard-coded constants in the JS for this v1.
- **No persistence**: Do not use `localStorage` or any storage for high scores.

## 9. Out of Scope (Explicit)

- User accounts, authentication, or any backend.
- Cross-session high scores or leaderboards.
- Multiple game modes or advanced level selection.
- Mobile/touch optimization.
- Localizations or multiple languages.

## 10. Demo & Acceptance Criteria

### 10.1 Demo Plan

- Open the game in a **desktop browser** from a local dev server.
- Perform a **scripted playthrough**:
  1. Load the page; show title, instructions, and `Start Game`.
  2. Start the game.
  3. Use keyboard arrows to move.
  4. Show that items spawn and move; demonstrate scoring.
  5. Keep playing until difficulty visibly increases (more/faster items).
  6. Allow the timer to reach the end.
  7. Show the end-of-run state with final score and `Play Again`.

### 10.2 Acceptance Criteria

The feature is considered **complete** when all of the following hold:

1. **Gameplay**
   - Player can control a character via keyboard (at least left/right).
   - Items spawn from the top and move downward.
   - Collisions between player and items are detected.
   - Score increments and is visible during play.
   - Difficulty clearly increases over time.

2. **Flow**
   - There is a simple start state with instructions and a clear entry into gameplay.
   - A run ends automatically (e.g., timer expiry) without a harsh “you lose” message.
   - End-of-run screen shows the final score.
   - Player can start a new run without reloading the page.

3. **Technical**
   - Implemented using only HTML/CSS/vanilla JS.
   - Works in latest Chrome/Edge/Firefox on desktop.
   - Feels smooth on a modern desktop machine.

4. **UX & Visuals**
   - Text is readable and colors are clear.
   - Visuals are simple but not completely raw boxes (e.g., basic icons or sprites).
   - Basic sound effects play on key game events (e.g., successful catch).

## 11. Future Enhancements (Optional, Not Part of v1)

These are ideas that **may be implemented later** but are not required for acceptance:

- High score persistence via `localStorage`.
- Additional item types or power-ups.
- Multiple difficulty modes or selectable levels.
- Mobile/touch controls.
- Theming (e.g., seasonal skins, custom art).
- Background music with a mute toggle.
