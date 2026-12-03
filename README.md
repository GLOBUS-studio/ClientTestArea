# ClientTestArea

Static landing page for the GLOBUS.studio customer test area.

## Structure

- `app/index.html` — the page
- `app/ui/globus.css` — styles
- `app/ui/globus.js` — navigation and reveal animations
- `tools/serve.mjs` — local static server
- `tools/screenshot.mjs` — writes `screenshots/landing-desktop.png` and `screenshots/landing-mobile.png`
- `tests/` — local Playwright checks (not part of CI or deployment)

The landing was migrated from the Fat-Free PHP template to plain static HTML.
No PHP is required to serve it.

## Local preview

```bash
npm install
npm run serve
```

Open `http://127.0.0.1:4173`.

## Screenshots

```bash
npm run screenshot
```

## Tests

```bash
npm test
```

Tests are intentionally local-only. The deploy workflow copies `app/` and must
not run the test suite.
