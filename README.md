# Slipgrid

Tic-tac-toe on a moving board. Plain HTML, CSS and JavaScript with no dependencies.

## Features
- **Sliding board:** every third move, a row or column shifts and wraps around
- **Forecast:** the coming slide is announced, and highlighted one move before
- **Anchor:** each player can cancel one slide per round
- **Still board:** switch to classic rules
- Play a friend or the computer, with a running score
- Light and dark themes, keyboard friendly, respects reduced motion

## Rules
Three in a row wins. A line made by placing a mark wins immediately, before any slide.
If a slide completes lines for both players, or the board fills, it is a draw.

## Run
Open `index.html` in a browser.

## Tests
`node test.js`

## Project structure
- `index.html`: page layout
- `style.css`: styling and themes
- `logic.js`: game rules
- `script.js`: screen and controls
- `test.js`: rule tests

## Live demo
In the repo, go to Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`.
