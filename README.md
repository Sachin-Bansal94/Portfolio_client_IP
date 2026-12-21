# Indu Patel | Product analytics and engineering · V3

Static HTML, CSS and browser JS with one local Manrope font. The homepage presents three technical projects, two internships, project-linked skills and a recruiter overview. The second route covers YouTube performance research. Theme selection persists across both pages. Git contains a ready-to-serve dist/ release candidate. Only serve that directory on public infrastructure. The project root can contain confidential originals.

## Public build

Use Node 24, npm ci, npx playwright install chromium and npm run build. Run python privacy.py. Serve using python -m http.server 8147 --bind 127.0.0.1 --directory dist. Set SITE_URL to the confirmed HTTPS origin before the release build for canonical links, absolute sharing images and sitemap. The two routes are index.html and lab.html.

Source photographs are private. Reviewed responsive derivatives live in assets/. Run node photos.mjs only when regenerating with the original set present. Verify crops before rebuilding. To refresh the sales groups use Python with openpyxl and run python aggregate.py "path/to/archive.zip". Recheck insights and assertions after changes.

## Private client review

Place the two original Studio archives in client_assets/ locally. Run python test_analytics.py then npm run review. Use python -m http.server 8148 --bind 127.0.0.1 --directory qa/review. Keep the entire qa/ folder local. The review page loads private data from a local script. The public build contains methods and a separate comparison based on three dated public YouTube listings from creator.mjs. public-content.json allows no Studio metrics. Changing that list requires a separate reviewed release implementation.

## Verification

With both servers running, use npm run lint, npm test, node sales-test.mjs, node mobile.mjs, node flagship.mjs, node gallery-test.mjs, node creator-test.mjs and npm run audit. Gallery checks require public video access. Review browser diagnostics and axe results as well as exit status. No TypeScript configuration or runtime framework is needed.

## Change and release notes

Edit portfolio copy in index.html, project behavior in app.js and theme tokens in style.css. Update lab.html and lab.css for the case study. Studio interface changes belong in studio.html and studio.js and stay in local review. Use node --check dist/app.js and node --check studio.js for syntax. Lint checks Prettier formatting. No standalone type-check target is configured.

The sanitized one-page résumé and 1200 by 630 social image are regenerated during the build. Confirm the final domain, current links, content and publication permissions with the client before any push to a connected branch. The default candidate origin is https://indupatel.pages.dev/. Keep private review files, documents and screenshots local. Run the privacy check before release, including after updating an older deployment directory.
