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
async function correction(p, value = "100") {
  await nav(p, "Data quality");
  await p
    .getByRole("button", { name: "Inspect · Wasama · Malaria", exact: true })
    .click();
  await p.getByRole("button", { name: "Revise counts", exact: true }).click();
  await p
    .getByRole("spinbutton", { name: "Cases or events", exact: true })
    .fill(value);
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
  async function forecastDecision(p) {
    await nav(p, "Forecasts");
    await p
      .locator('#fc-form [name="decision"]')
      .selectOption("Defer decision");
    await p.locator('#fc-form [name="reason"]').selectOption({ index: 1 });
    await p.locator('#fc-form [name="owner"]').selectOption({ index: 1 });
    await p
      .getByRole("button", { name: "Record decision", exact: true })
      .click();
  }
  async function saveDemo(p) {
    await nav(p, "Decisions");
    await p
      .getByRole("button", { name: "Save on device", exact: true })
      .click();
  }
  async function restore(p) {
    await nav(p, "Decisions");
    await p.getByRole("button", { name: "Restore", exact: true }).click();
    await p
      .getByRole("button", { name: "Restore saved copy", exact: true })
      .click();
  }
  const snapshot = (p) =>
    p.evaluate(() => {
      const { when, ...s } = dcSnapshot();
      return JSON.parse(JSON.stringify(s));
    });
  const fixtureContext = await browser.newContext({
    serviceWorkers: process.env.TEST_URL ? "allow" : "block",
  });
  let fixture;
  try {
    const p = await fixtureContext.newPage();
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await p.locator("h1").waitFor();
    await correction(p);
    await forecastDecision(p);
    await nav(p, "Decisions");
    await p
      .getByRole("button", { name: "Assign review", exact: true })
      .first()
      .click();
    await p.getByRole("button", { name: "Save review", exact: true }).click();
    await p.getByRole("button", { name: "Record time", exact: true }).click();
    for (let i = 0; i < 4; i++)
      await p.locator("#timeField" + i).fill(String(i + 1));
    await p.locator("#timeDone").check();
    await p
      .getByRole("button", { name: "Record attempt", exact: true })
      .click();
    await saveDemo(p);
    fixture = await p.evaluate(() =>
      JSON.parse(localStorage.getItem(dcCacheKey())),
    );
    for (const key of [
      "revisionLog",
      "dcHistory",
      "workTimes",
      "fcRecords",
      "issuedForecasts",
      "flow",
    ])
      assert.ok(fixture[key].length, key + " fixture must be populated");
    await fs.writeFile(
      path.join(out, "valid-recovery-fixture.json"),
      JSON.stringify(fixture, null, 2),
    );
  } finally {
    await fixtureContext.close();
  }

  const mutations = [
    ["null forecast review", (s) => (s.fcRecords = [null])],
    ["empty forecast review", (s) => (s.fcRecords = [{}])],
    ["primitive forecast review", (s) => (s.fcRecords = [true])],
    ["invalid forecast scope", (s) => (s.fcRecords[0].scope = [{}])],
    ["invalid forecast date", (s) => (s.fcRecords[0].due = "2026-02-30")],
    ["invalid forecast count", (s) => (s.fcRecords[0].expected = "bad")],
    ["null forecast snapshot", (s) => (s.issuedForecasts = [null])],
    ["empty forecast snapshot", (s) => (s.issuedForecasts = [{}])],
    ["missing forecast inputs", (s) => delete s.issuedForecasts[0].inputs],
    ["null forecast input", (s) => (s.issuedForecasts[0].inputs[0] = null)],
    [
      "invalid history counts",
      (s) => (s.issuedForecasts[0].inputs[0].valid = "bad"),
    ],
    [
      "null forecast estimate",
      (s) => (s.issuedForecasts[0].estimates[0] = null),
    ],
    ["missing forecast lead", (s) => s.issuedForecasts[0].estimates.pop()],
    ["wrong forecast lead", (s) => (s.issuedForecasts[0].estimates[1].h = 1)],
    [
      "malformed adaptive estimate",
      (s) => (s.issuedForecasts[0].estimates[0].adaptive = "bad"),
    ],
    [
      "invalid adaptive estimate",
      (s) => (s.issuedForecasts[0].estimates[0].adaptive.prediction = "bad"),
    ],
    ["invalid snapshot date", (s) => (s.issuedForecasts[0].saved = "bad")],
    ["null decision history", (s) => (s.dcHistory = [null])],
    ["invalid decision area", (s) => (s.dcHistory[0].area = [{}])],
    [
      "invalid review minutes",
      (s) => (s.workTimes[0].minutes = [1, 2, null, 4]),
    ],
    ["inconsistent review total", (s) => (s.workTimes[0].total = 999)],
    ["null follow-up", (s) => (s.flow[0][1] = null)],
    ["malformed follow-up log", (s) => (s.flow[0][1].log = {})],
    ["malformed original flags", (s) => (s.flow[0][1].originalFlags = {})],
    ["invalid task reference", (s) => (s.flow[0][0] = Number.MAX_SAFE_INTEGER)],
    ["duplicate task reference", (s) => s.flow.push(s.flow[0])],
    ["invalid correction CSV", (s) => (s.revisionLog[0].after = ["broken"])],
    [
      "mismatched correction source",
      (s) => (s.revisionLog[0].before = ["different"]),
    ],
    [
      "unsafe source number",
      (s) => (s.sourceNumber = Number.MAX_SAFE_INTEGER + 1),
    ],
  ];
  for (const [name, mutate] of mutations)
    await test("reject " + name + " before changing session", async (p) => {
      const damaged = structuredClone(fixture);
      mutate(damaged);
      await p.evaluate(
        (s) => localStorage.setItem(dcCacheKey(), JSON.stringify(s)),
        damaged,
      );
      await correction(p, "110");
      await nav(p, "Bulletins");
      await p.locator(".verify").first().click();
      await nav(p, "Decisions");
      const before = await snapshot(p);
      const reviews = await p.evaluate(() => {
        window.recoveryTestRaw = raw;
        return [...sectionReviews];
      });
      const stored = await p.evaluate(() => localStorage.getItem(dcCacheKey()));
      await restore(p);
      assert.match(await p.getByRole("dialog").innerText(), /unavailable/);
      assert.deepEqual(await snapshot(p), before);
      assert.deepEqual(await p.evaluate(() => [...sectionReviews]), reviews);
      assert.equal(
        await p.evaluate(() => raw === window.recoveryTestRaw),
        true,
      );
      assert.equal(
        await p.evaluate(() => localStorage.getItem(dcCacheKey())),
        stored,
      );
      await p
        .getByRole("dialog")
        .getByRole("button", { name: "Close", exact: true })
        .click();
      await nav(p, "Forecasts");
      await p.locator("#fc-form").waitFor();
      await nav(p, "Overview");
      await p.getByRole("combobox", { name: "Condition", exact: true }).selectOption("All conditions");
      assert.equal((await stats(p)).cases, 112390);
    });
  for (const legacy of [false, true])
    await test(
      legacy
        ? "restore older snapshot without adaptive estimates"
        : "restore complete saved history and use all forecast leads",
      async (p) => {
        const saved = structuredClone(fixture);
        if (legacy)
          for (const estimate of saved.issuedForecasts[0].estimates)
            delete estimate.adaptive;
        await p.evaluate(
          (s) => localStorage.setItem(dcCacheKey(), JSON.stringify(s)),
          saved,
        );
        await restore(p);
        const { when, ...expected } = saved;
        assert.deepEqual(await snapshot(p), expected);
        await nav(p, "Forecasts");
        for (let h = 1; h <= 4; h++) {
          await p.locator('.fc-card[data-act="horizon-' + h + '"]').click();
          assert.equal(await p.locator("#fc-archive tbody tr").count(), 1);
          await p.locator("#fc-form").waitFor();
        }
        const dl = p.waitForEvent("download");
        await p.locator("#fc-download").click();
        const file = await dl;
        const text = await fs.readFile(await file.path(), "utf8");
        assert.match(text, /Defer decision/);
        await nav(p, "Data quality");
        await nav(p, "Decisions");
        await nav(p, "Overview");
        await p.getByRole("combobox", { name: "Condition", exact: true }).selectOption("All conditions");
        assert.equal((await stats(p)).cases, 112380);
      },
    );
  await test("restore varied profile with forecast decision", async (p) => {
    await p
      .getByRole("banner")
      .getByRole("button", { name: "Data", exact: true })
      .click();
    await p
      .getByRole("button", { name: "Varied reporting", exact: true })
      .click();
    await forecastDecision(p);
    await saveDemo(p);
    const before = await snapshot(p);
    await p.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    await restore(p);
    assert.deepEqual(await snapshot(p), before);
    await nav(p, "Forecasts");
    await p.locator("#fc-form").waitFor();
  });
  await test("restore withheld forecast decision with nullable fields", async (p) => {
    await p
      .getByRole("combobox", { name: "Week ending period" })
      .selectOption("2026-W01");
    await forecastDecision(p);
    await saveDemo(p);
    const before = await snapshot(p);
    assert.equal(before.issuedForecasts.length, 0);
    await p.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    await restore(p);
    assert.deepEqual(await snapshot(p), before);
    await nav(p, "Forecasts");
    await p.locator("#fc-form").waitFor();
  });
  await test("restore complete copy offline after browser restart", async () => {
    const profile = await fs.mkdtemp(path.join(out, "restart-"));
    const launch = {
      headless: true,
      ...(process.env.CHROMIUM_PATH
        ? { executablePath: process.env.CHROMIUM_PATH }
        : {}),
    };
    let context;
    try {
      context = await chromium.launchPersistentContext(profile, launch);
      let p = await context.newPage();
      await p.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await p.locator("h1").waitFor();
      await p.evaluate(
        (s) => localStorage.setItem(dcCacheKey(), JSON.stringify(s)),
        fixture,
      );
      await p.waitForFunction(
        () => !!navigator.serviceWorker.controller,
        {},
        { timeout: 60000 },
      );
      await context.close();
      context = null;
      context = await chromium.launchPersistentContext(profile, launch);
      await context.setOffline(true);
      p = await context.newPage();
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await p.locator("h1").waitFor();
      await restore(p);
      const { when, ...expected } = fixture;
      assert.deepEqual(await snapshot(p), expected);
      await nav(p, "Forecasts");
      await p.locator("#fc-form").waitFor();
      assert.deepEqual(errors, []);
    } finally {
      await context?.close();
      await fs.rm(profile, { recursive: true, force: true });
    }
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
