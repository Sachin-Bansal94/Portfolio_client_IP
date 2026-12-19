# Indu Patel portfolio

## Static deployment

Publish only the tracked `dist/` directory. Leave the build command empty when using the checked-in build. The root HTML is source and depends on generated files. No server or API keys are required.

## Local development

Use Node 24. Run `npm ci`, `npx playwright install chromium`, then `npm run build`. Serve with `python -m http.server 8147 --bind 127.0.0.1 --directory dist` and visit http://127.0.0.1:8147/.

After source edits regenerate and commit dist alongside the source. Set SITE_URL to the final HTTPS origin before building for a custom domain to generate canonical and sitemap metadata.

With the server running, use `npm test`, `node sales-test.mjs`, `node mobile.mjs` and `npm run audit`. Reports go to qa/. Use `npm run lint` for formatting checks.

The sales explorer uses grouped data in assets/totals.json. To refresh from a compatible workbook archive, use Python with openpyxl and run `python aggregate.py "path/to/archive.zip"` then rebuild. Check editorial totals and test expectations before release.
