const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");
const root = path.resolve(__dirname, "..");
const out = path.resolve(
  process.env.TEST_OUTPUT || path.join(__dirname, "output"),
);
const header = "week,region,zone,woreda,condition,cases,deaths,status";
const rows = [
  "2026-W48,Afar,Kilbati (Zone 2),Wasama,Malaria,10,1,On time",
  "2026-W49,Afar,Kilbati (Zone 2),Wasama,Malaria,20,2,Late",
  "2026-W48,Central Ethiopia,Hadiya,Shashogo,Malaria,0,0,On time",
  "2026-W49,Central Ethiopia,Hadiya,Shashogo,Malaria,,,Missing",
];
const csv = (rs = rows, h = header) => [h, ...rs].join("\r\n");
let browser,
  server,
  url,
  passed = 0,
  failed = 0;
async function test(name, fn) {
  if (
    process.env.TEST_FILTER &&
    !new RegExp(process.env.TEST_FILTER).test(name)
  )
    return;
  const context = await browser.newContext({
    serviceWorkers: process.env.TEST_URL ? "allow" : "block",
    acceptDownloads: true,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    if (process.env.EXPECTED_BUILD)
      assert.equal(
        await page.locator("meta[name=epiwatch-build]").getAttribute("content"),
        process.env.EXPECTED_BUILD,
      );
    await page.locator("h1").waitFor();
    await fn(page, context);
    assert.deepEqual(errors, []);
    passed++;
    console.log("PASS " + name);
  } catch (e) {
    failed++;
    console.error("FAIL " + name + "\n" + e.stack);
    await page
      .screenshot({
        path: path.join(out, name.replace(/\W/g, "_") + ".png"),
        fullPage: true,
      })
      .catch(() => {});
  } finally {
    await context.close();
  }
}
async function nav(p, name) {
  // Count workflows now require one indicator. Keep recovery tests on the same
  // explicit disease, while surveillance.cjs verifies the aggregate-view gate.
  if (["Forecasts", "Bulletins"].includes(name) &&
      await p.getByRole("combobox", { name: "Condition", exact: true }).inputValue() === "All conditions") {
    await p.getByRole("combobox", { name: "Condition", exact: true }).selectOption("Malaria");
  }
  await p
    .getByRole("navigation")
    .getByRole("button", { name, exact: true })
    .click();
}
async function load(p, text) {
  await p
    .getByRole("banner")
    .getByRole("button", { name: "Data", exact: true })
    .click();
  await p.locator("#file").setInputFiles({
    name: "synthetic.csv",
    mimeType: "text/csv",
    buffer: Buffer.from(text),
  });
  await p.getByRole("button", { name: "Use CSV", exact: true }).click();
  await p.waitForFunction(
    () =>
      !document.querySelector("dialog").open ||
      !document.querySelector("#importErr").textContent.includes("Checking"),
  );
  return p.evaluate(() =>
    document.querySelector("dialog").open
      ? document.querySelector("#importErr").textContent
      : null,
  );
}
const stats = (p) =>
  p.evaluate(() => ({ demo, version: getRevisionKey(), ...model.now }));
async function correction(p) {
  await nav(p, "Data quality");
  await p
    .getByRole("button", { name: "Inspect · Wasama · Malaria", exact: true })
    .click();
  await p.getByRole("button", { name: "Revise counts", exact: true }).click();
  await p
    .getByRole("spinbutton", { name: "Cases or events", exact: true })
    .fill("100");
  await p
    .getByRole("combobox", { name: "Reason for revision", exact: true })
    .selectOption({ label: "Corrected count" });
  await p
    .getByRole("button", { name: "Apply correction", exact: true })
    .click();
}
(async () => {
  await fs.mkdir(out, { recursive: true });
  if (process.env.TEST_URL) url = process.env.TEST_URL;
  else {
    server = http.createServer(async (req, res) => {
      try {
        const name = decodeURIComponent(
          new URL(req.url, "http://localhost").pathname,
        );
        const file = path.resolve(
          root,
          "." + (name.endsWith("/") ? name + "index.html" : name),
        );
        if (!file.startsWith(root + path.sep)) throw Error();
        res.setHeader(
          "Content-Type",
          file.endsWith(".json")
            ? "application/json"
            : file.endsWith(".js")
              ? "text/javascript"
              : file.endsWith(".css")
                ? "text/css"
                : file.endsWith(".woff2")
                  ? "font/woff2"
                  : file.endsWith(".gz")
                    ? "application/gzip"
                    : "text/html",
        );
        res.end(await fs.readFile(file));
      } catch {
        res.statusCode = 404;
        res.end("Not found");
      }
    });
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    url = `http://127.0.0.1:${server.address().port}/`;
  }
  browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
  });
  await test("valid CSV and zero versus missing", async (p) => {
    assert.equal(await load(p, csv()), null);
    const s = await stats(p);
    assert.equal(s.demo, false);
    assert.equal(s.expected, 2);
    assert.equal(s.received, 1);
    assert.equal(s.valid, 1);
    assert.equal(s.cases, 20);
    assert.equal(s.deaths, 2);
    await p
      .getByRole("combobox", { name: "Week ending period" })
      .selectOption("2026-W48");
    const prev = await stats(p);
    assert.equal(prev.valid, 2);
    assert.equal(prev.cases, 10);
  });
  for (const [name, text, pattern] of [
    [
      "fractional count",
      csv(rows.map((r, i) => (i === 1 ? r.replace(",20,", ",1.5,") : r))),
      /whole counts/,
    ],
    [
      "text count",
      csv(rows.map((r, i) => (i === 1 ? r.replace(",20,", ",oops,") : r))),
      /whole counts/,
    ],
    [
      "invalid status",
      csv(rows.map((r, i) => (i === 1 ? r.replace("Late", "Submitted") : r))),
      /status must/,
    ],
    [
      "unknown condition",
      csv(
        rows.map((r, i) =>
          i === 1 ? r.replace("Malaria", "Unknown disease") : r,
        ),
      ),
      /unknown condition/,
    ],
    [
      "invalid week",
      csv(
        rows.map((r, i) => (i === 1 ? r.replace("2026-W49", "2026-W54") : r)),
      ),
      /valid ISO week/,
    ],
    [
      "invalid year week",
      csv(
        rows.map((r, i) => (i === 1 ? r.replace("2026-W49", "2025-W53") : r)),
      ),
      /valid ISO week/,
    ],
    [
      "missing header",
      csv(rows, header.replace(",status", "")),
      /8 comma-separated|exactly these columns/,
    ],
    ["empty data", header, /at least one data row/],
    [
      "broken quotes",
      header + '\n2026-W49,Afar,"Kilbati,Wasama,Malaria,20,2,On time',
      /quotes/,
    ],
    [
      "counts on missing",
      csv(
        rows.map((r, i) =>
          i === 3 ? r.replace(",,,Missing", ",0,0,Missing") : r,
        ),
      ),
      /leave both counts blank/,
    ],
  ])
    await test("reject " + name + " atomically", async (p) => {
      await load(p, csv());
      const before = await stats(p);
      const err = await load(p, text);
      assert.match(err, pattern);
      assert.deepEqual(await stats(p), before);
    });
  for (const [name, rs, valid, cases] of [
    ["identical duplicates", [...rows, rows[1]], 1, 20],
    [
      "conflicting duplicates",
      [...rows, rows[1].replace(",20,", ",21,")],
      0,
      null,
    ],
    [
      "negative counts",
      rows.map((r, i) => (i === 1 ? r.replace(",20,", ",-1,") : r)),
      0,
      null,
    ],
    [
      "deaths above cases",
      rows.map((r, i) => (i === 1 ? r.replace(",20,2,", ",20,21,") : r)),
      0,
      null,
    ],
    [
      "absent received counts",
      rows.map((r, i) => (i === 1 ? r.replace(",20,2,", ",,,") : r)),
      0,
      null,
    ],
  ])
    await test(name + " preserved and flagged", async (p) => {
      assert.equal(await load(p, csv(rs)), null);
      const s = await stats(p);
      assert.equal(s.received, 1);
      assert.equal(s.valid, valid);
      assert.equal(s.cases, cases);
      assert.equal(s.expected, 2);
      const flags = await p.evaluate(
        () => selectedRows(week).find((r) => r.woreda === "Wasama").flags,
      );
      assert.ok(
        flags.includes(
          name.includes("duplicates") ? "Duplicate" : "Inconsistent",
        ),
      );
      if (!valid) assert.ok(flags.includes("Inconsistent"));
    });
  await test("BOM and quoted comma", async (p) => {
    assert.equal(
      await load(
        p,
        "\uFEFF" + csv(rows.map((r) => r.replace("Wasama", '"Unit, quoted"'))),
      ),
      null,
    );
    assert.equal((await stats(p)).cases, 20);
  });
  await test("standalone mortality", async (p) => {
    assert.equal(
      await load(
        p,
        csv([
          "2026-W49,Afar,Kilbati (Zone 2),Wasama,Maternal death,,3,On time",
        ]),
      ),
      null,
    );
    await p
      .getByRole("combobox", { name: "Condition", exact: true })
      .selectOption({ label: "Maternal death" });
    assert.equal((await stats(p)).deaths, 3);
  });
  await test("implicit missing week", async (p) => {
    await load(p, csv([rows[0], rows[1].replace("2026-W49", "2026-W50")]));
    await p
      .getByRole("combobox", { name: "Week ending period" })
      .selectOption("2026-W49");
    const s = await stats(p);
    assert.equal(s.expected, 1);
    assert.equal(s.received, 0);
    assert.equal(s.cases, null);
  });
  await test("source correction and summary provenance", async (p) => {
    await correction(p);
    await nav(p, "Overview");
    assert.equal((await stats(p)).cases, 112380);
    const dl = p.waitForEvent("download");
    await p.getByRole("button", { name: "Export CSV", exact: true }).click();
    const d = await dl;
    assert.match(d.suggestedFilename(), /S1-R2/);
    const text = await fs.readFile(await d.path(), "utf8");
    assert.match(text, /Source version/);
    assert.match(text, /Exported UTC/);
    assert.match(text, /S1-R2/);
    await d.saveAs(path.join(out, "summary-S1-R2.csv"));
  });
  await test("save reload restore correction and decisions", async (p) => {
    await correction(p);
    await nav(p, "Forecasts");
    await p
      .getByRole("button", { name: "Save all leads", exact: true })
      .click();
    await nav(p, "Decisions");
    await p
      .getByRole("button", { name: "Assign review", exact: true })
      .first()
      .click();
    await p.getByRole("button", { name: "Save review", exact: true }).click();
    const before = await p.evaluate(() => dcSnapshot());
    assert.equal(before.revisionLog.length, 1);
    assert.equal(before.dcHistory.length, 1);
    assert.ok(before.issuedForecasts.length);
    await p
      .getByRole("button", { name: "Save on device", exact: true })
      .click();
    await p.reload();
    await p.getByRole("button", { name: "Restore", exact: true }).waitFor();
    await p.getByRole("button", { name: "Restore", exact: true }).click();
    await p
      .getByRole("button", { name: "Restore saved copy", exact: true })
      .click();
    const after = await p.evaluate(() => dcSnapshot());
    for (const k of [
      "revisionLog",
      "dcHistory",
      "issuedForecasts",
      "flow",
      "fcRecords",
      "workTimes",
    ])
      assert.deepEqual(after[k], before[k], k);
    await nav(p, "Overview");
    await p.getByRole("combobox", { name: "Condition", exact: true }).selectOption("All conditions");
    assert.equal((await stats(p)).cases, 112380);
    assert.equal((await stats(p)).version, "S1-R2");
  });
  await test("CSV cannot replace saved demo copy", async (p) => {
    await nav(p, "Decisions");
    await p
      .getByRole("button", { name: "Save on device", exact: true })
      .click();
    const saved = await p.evaluate(() => localStorage.getItem(dcCacheKey()));
    await load(p, csv());
    await nav(p, "Decisions");
    assert.match(
      await p.locator("main").innerText(),
      /disabled for imported data/,
    );
    assert.equal(
      await p.evaluate(() => localStorage.getItem(dcCacheKey())),
      saved,
    );
    await p.reload();
    await p.getByRole("button", { name: "Restore", exact: true }).waitFor();
  });
  await test("malformed saved copy fails without changing session", async (p) => {
    await nav(p, "Decisions");
    await p
      .getByRole("button", { name: "Save on device", exact: true })
      .click();
    await p.evaluate(() => {
      const s = JSON.parse(localStorage.getItem(dcCacheKey()));
      s.revisionLog = [{}];
      localStorage.setItem(dcCacheKey(), JSON.stringify(s));
    });
    await p.reload();
    await p.getByRole("button", { name: "Restore", exact: true }).click();
    await p
      .getByRole("button", { name: "Restore saved copy", exact: true })
      .click();
    assert.match(await p.getByRole("dialog").innerText(), /unavailable/);
    assert.equal((await stats(p)).version, "S1-R1");
    assert.equal((await stats(p)).cases, 112370);
  });
  await test("monthly labels and unavailable comparison", async (p) => {
    await nav(p, "Bulletins");
    await p
      .getByRole("combobox", { name: "Report length" })
      .selectOption("month");
    assert.match(
      await p.locator(".match-figures").innerText(),
      /weekly average/,
    );
    await p.getByRole("combobox", { name: "Report length" }).selectOption("1");
    await p
      .getByRole("combobox", { name: "Week ending period" })
      .selectOption("2026-W01");
    assert.match(
      await p.locator(".narrative").innerText(),
      /no preceding reporting period/,
    );
    assert.match(
      await p.locator(".reviewline").innerText(),
      /narrative sections/,
    );
  });
  await test("bilingual print layout and standalone report", async (p) => {
    await nav(p, "Bulletins");
    await p.getByRole("button", { name: "Both", exact: true }).click();
    await p.evaluate(() => document.fonts.ready);
    await p.emulateMedia({ media: "print" });
    await p.evaluate(() => fitSheets());
    const layout = await p.locator(".paper").evaluateAll((ps) =>
      ps.map((el) => ({
        lang: el.lang,
        width: el.clientWidth,
        height: el.clientHeight,
        scrollHeight: el.scrollHeight,
        scrollWidth: el.scrollWidth,
      })),
    );
    await fs.writeFile(
      path.join(out, "print-layout.json"),
      JSON.stringify(layout, null, 2),
    );
    assert.equal(layout.length, 4);
    for (const l of layout) {
      assert.ok(l.scrollHeight <= l.height + 2, JSON.stringify(l));
      assert.ok(l.scrollWidth <= l.width + 2, JSON.stringify(l));
    }
    await p.pdf({
      path: path.join(out, "weekly-bilingual.pdf"),
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    await p.emulateMedia({ media: "screen" });
    const dl = p.waitForEvent("download");
    await p
      .getByRole("button", { name: "Download report", exact: true })
      .click();
    await (await dl).saveAs(path.join(out, "weekly-bilingual.html"));
    const saved = await fs.readFile(path.join(out, "weekly-bilingual.html"), "utf8");
    assert.equal((saved.match(/data:font\/woff2;base64,/g) || []).length, 4, "All font files must travel with the standalone report");
    assert.doesNotMatch(saved, /url\(["']?fonts\//);
    assert.match(saved, /\.paper\.narrative\.extended/);
  });

  await test("monthly bilingual PDF and standalone printing", async (p) => {
    await nav(p, "Bulletins");
    await p
      .getByRole("combobox", { name: "Report length" })
      .selectOption("month");
    await p.getByRole("button", { name: "Both", exact: true }).click();
    await p.evaluate(() => document.fonts.ready);
    await p.emulateMedia({ media: "print" });
    await p.evaluate(() => fitSheets());
    await p.pdf({
      path: path.join(out, "monthly-bilingual.pdf"),
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    const standalone = await fs.readFile(
      path.join(out, "weekly-bilingual.html"),
      "utf8",
    );
    await p.context().setOffline(true);
    await p.setContent(standalone);
    await p.evaluate(() => document.fonts.ready);
    const fonts = await p.evaluate(() => [...document.fonts].map(f => ({ family: f.family, status: f.status })));
    for (const family of ['DM', 'Eth']) assert.ok(fonts.some(f => f.family === family && f.status === 'loaded'), family + ' must render offline');
    await p.pdf({
      path: path.join(out, "downloaded-bilingual.pdf"),
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
  });
  await test("storage failure preserves working session", async (p) => {
    await correction(p);
    await nav(p, "Decisions");
    await p.evaluate(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException("Quota exceeded", "QuotaExceededError");
      };
    });
    await p
      .getByRole("button", { name: "Save on device", exact: true })
      .click();
    assert.match(await p.getByRole("dialog").innerText(), /unavailable/);
    assert.equal((await stats(p)).cases, 112380);
    assert.equal((await stats(p)).version, "S1-R2");
  });
  console.log(`\n${passed} passed; ${failed} failed. Artifacts: ${out}`);
})()
  .catch((e) => {
    failed++;
    console.error(e);
  })
  .finally(async () => {
    await browser?.close();
    server?.close();
    process.exitCode = failed ? 1 : 0;
  });
