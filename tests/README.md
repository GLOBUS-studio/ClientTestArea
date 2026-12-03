# Local tests

Playwright checks for the static landing page. **Local only** — these tests are
not part of any CI workflow and must not be added to the deploy pipeline.
Deployment only rsyncs the `app/` directory.

## Run

```bash
npm install
npm test
```

The tests start a tiny static server from `tools/serve.mjs` on port `4173`.
