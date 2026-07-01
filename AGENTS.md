# AGENTS instructions for this project

## Project overview
- This is a small static web app for an astro-weight calculator.
- The main UI is in [index.html](index.html), the logic is in [main.js](main.js), and browser-based verification lives in [test/main.spec.js](test/main.spec.js).
- Keep changes lightweight and compatible with the existing plain HTML/JavaScript setup.

## Working conventions
- Prefer simple, direct edits over introducing new frameworks or build tooling.
- Preserve the existing element IDs used by the Playwright tests, especially for the input, select, button, and output elements.
- When changing the page experience, keep the implementation easy to understand and test.

## Verification
- Run npm test after changes that affect markup, behavior, or user-visible output.
- For local preview, use npm start.

## Guidance for zoom-related requests
- If a request says to “change zoom,” treat it as a UI presentation change unless the user specifies a different behavior.
- Prefer CSS-based adjustments for zooming or scaling content, and keep the layout accessible and stable.
- If a zoom change affects visible layout or interactivity, update the relevant tests accordingly.
