# EpiWatch regression checks

These tests serve the checked-out EpiWatch files on a loopback address and use a fresh,
isolated Chromium profile for every case. They never change the deployed site or a
person's saved browser work. All imported counts and corrections are synthetic.

## Run

Requires Node.js 20 or newer:

```sh
cd epiwatch/tests
npm install
npx playwright install chromium
npm test
```

For an already installed browser/runtime, set `PLAYWRIGHT_MODULE` to its Playwright
module directory and `CHROMIUM_PATH` to the Chromium executable. `TEST_OUTPUT`
overrides the output directory. A local listener and browser process must be allowed
by the execution environment.

## Coverage

- Valid CSVs, explicit zeros, BOM/quoted fields, standalone mortality, implicit gaps.
- Rejection of malformed headers, quotes, weeks, statuses, conditions, fractional or
  textual counts, and counts attached to missing reports. Rejections must preserve
  the previously loaded dataset.
- Identical versus conflicting duplicates, negative counts, absent counts and deaths
  greater than cases: unusable counts are excluded and quality flags retained.
- Source corrections and versioned summary exports.
- Saving, reloading and restoring corrections, decision assignments, quality follow-up
  and forecast snapshots. Imported CSV data cannot overwrite saved demo work.
- Malformed recovery data and browser storage failures must leave current work intact.
- Monthly-average labels and first-week comparison messages.
- Weekly/monthly bilingual PDF generation and printing the downloaded HTML bulletin.

The runner exits nonzero on failures or uncaught page errors. Artifacts are written to
`output/` (ignored by Git). PDFs require visual review in addition to DOM overflow
checks. For example, use `pdfinfo`, `pdftotext -layout`, and `pdftoppm -png`.

## Verified on this change

27 cases passed in headless Chromium. The weekly, monthly and downloaded-HTML PDFs
were each four A4 pages; English and Amharic text extracted without replacement
glyphs. Rendered narrative and bulletin pages were checked for clipped text, missing
characters, chart/table layout and page breaks. This is functional/rendering testing,
not a linguistic validation of the translations or a cross-browser certification.
