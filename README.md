# ClientTestArea

Static landing page for the GLOBUS.studio customer test area.

- Website: [globus.studio](https://globus.studio)
- Live test area: [our-clients-are.top](https://our-clients-are.top)

## Structure

- `app/index.html` — the page
- `app/ui/globus.css` — styles
- `app/ui/globus.js` — navigation and reveal animations
- `tools/serve.mjs` — local static server
- `tools/screenshot.mjs` — writes `screenshots/landing-desktop.png` and `screenshots/landing-mobile.png`
- `tools/og.mjs` — writes `app/og-test-area-1200x630.jpg` and `app/og-test-area-1024x512.jpg`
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

## Social preview images

```bash
npm run og
```

Regenerates the Open Graph and Twitter card images from the same visual
language as the landing page.

## Tests

```bash
npm test
```

Tests are intentionally local-only. The deploy workflow copies `app/` and must
not run the test suite.

## License

[MIT](LICENSE) © 2026 Yevhen Leonidov
