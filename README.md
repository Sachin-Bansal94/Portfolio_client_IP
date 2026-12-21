# Indu Patel portfolio

Static HTML, CSS and browser JS. Git contains a ready-to-serve dist/ release candidate. Only serve that directory on public infrastructure. The project root can contain confidential originals.

## Public build

Use Node 24, npm ci, npx playwright install chromium and npm run build. Run python privacy.py. Serve using python -m http.server 8147 --bind 127.0.0.1 --directory dist. Set SITE_URL to the confirmed HTTPS origin before the release build for canonical links, absolute sharing images and sitemap. The two routes are index.html and lab.html.

Source photographs are private. Reviewed responsive derivatives live in assets/. Run node photos.mjs only when regenerating with the original set present. Verify crops before rebuilding. To refresh the sales groups use Python with openpyxl and run python aggregate.py "path/to/archive.zip". Recheck insights and assertions after changes.

## Private client review

Place the two original Studio archives in client_assets/ locally. Run python test_analytics.py then npm run review. Use python -m http.server 8148 --bind 127.0.0.1 --directory qa/review. Keep the entire qa/ folder local. The review page loads private data from a local script. The public build contains the case methodology alone. public-content.json allows no Studio metrics. Changing that list requires a separate reviewed release implementation.

## Verification

With both servers running, use npm run lint, npm test, node sales-test.mjs, node mobile.mjs, node flagship.mjs, node gallery-test.mjs and npm run audit. Gallery checks require public video access. Review browser diagnostics and axe results as well as exit status. No TypeScript configuration or runtime framework is needed.
