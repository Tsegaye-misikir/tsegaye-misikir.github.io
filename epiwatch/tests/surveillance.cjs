const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");
const root = path.resolve(__dirname, "..");
const out = path.resolve(process.env.TEST_OUTPUT || path.join(__dirname, "output"));
const header = "week,region,zone,woreda,condition,cases,deaths,status";
// Malaria falls enough to conceal a doubling of measles in a combined total.
// Cholera has both an explicit zero and an absent report in the current week.
const rows = [
  "2026-W48,Afar,Kilbati (Zone 2),Wasama,Malaria,1000,0,On time",
  "2026-W49,Afar,Kilbati (Zone 2),Wasama,Malaria,800,0,On time",
  "2026-W48,Afar,Kilbati (Zone 2),Wasama,Measles,10,0,On time",
  "2026-W49,Afar,Kilbati (Zone 2),Wasama,Measles,20,0,On time",
  "2026-W48,Afar,Kilbati (Zone 2),Wasama,Cholera,0,0,On time",
  "2026-W49,Afar,Kilbati (Zone 2),Wasama,Cholera,0,0,On time",
  "2026-W48,Central Ethiopia,Hadiya,Shashogo,Malaria,100,0,On time",
  "2026-W49,Central Ethiopia,Hadiya,Shashogo,Malaria,50,0,On time",
  "2026-W48,Central Ethiopia,Hadiya,Shashogo,Measles,0,0,On time",
  "2026-W49,Central Ethiopia,Hadiya,Shashogo,Measles,0,0,On time",
  "2026-W48,Central Ethiopia,Hadiya,Shashogo,Cholera,0,0,On time",
  "2026-W49,Central Ethiopia,Hadiya,Shashogo,Cholera,,,Missing",
];
let browser, server, url, passed = 0, failed = 0;
async function test(name, fn) {
  if (process.env.TEST_FILTER && !new RegExp(process.env.TEST_FILTER).test(name)) return;
  const context = await browser.newContext({ serviceWorkers: "block", acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.locator("h1").waitFor();
    if (process.env.EXPECTED_BUILD) assert.equal(await page.locator("meta[name=epiwatch-build]").getAttribute("content"), process.env.EXPECTED_BUILD);
    await fn(page);
    assert.deepEqual(errors, []);
    passed++;
    console.log("PASS " + name);
  } catch (error) {
    failed++;
    console.error("FAIL " + name + "\n" + error.stack);
    await page.screenshot({ path: path.join(out, "surveillance-" + name.replace(/\W/g, "_") + ".png"), fullPage: true }).catch(() => {});
  } finally { await context.close(); }
}
async function nav(p, name) {
  await p.getByRole("navigation").getByRole("button", { name, exact: true }).click();
}
async function choose(p, name) {
  await p.getByRole("combobox", { name: "Condition", exact: true }).selectOption(name);
}
async function load(p, data = rows) {
  await p.getByRole("banner").getByRole("button", { name: "Data", exact: true }).click();
  await p.locator("#file").setInputFiles({ name: "synthetic-signals.csv", mimeType: "text/csv", buffer: Buffer.from([header, ...data].join("\r\n")) });
  await p.getByRole("button", { name: "Use CSV", exact: true }).click();
  await p.waitForFunction(() => !document.querySelector("dialog").open || !document.querySelector("#importErr").textContent.includes("Checking"));
  assert.equal(await p.getByRole("dialog").isVisible(), false);
}
function diseaseRow(p, name) {
  return p.locator("#disease-summary").getByRole("row").filter({ has: p.getByRole("button", { name, exact: true }) });
}
(async () => {
  await fs.mkdir(out, { recursive: true });
  if (process.env.TEST_URL) url = process.env.TEST_URL;
  else {
    server = http.createServer(async (req, res) => {
      try {
        const name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
        const file = path.resolve(root, "." + (name.endsWith("/") ? name + "index.html" : name));
        if (!file.startsWith(root + path.sep)) throw Error();
        res.setHeader("Content-Type", file.endsWith(".json") ? "application/json" : file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : file.endsWith(".woff2") ? "font/woff2" : file.endsWith(".gz") ? "application/gzip" : "text/html");
        res.end(await fs.readFile(file));
      } catch { res.statusCode = 404; res.end("Not found"); }
    });
    await new Promise((resolve, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", resolve); });
    url = `http://127.0.0.1:${server.address().port}/`;
  }
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });

  await test("overview separates disease counts from reporting quality", async p => {
    assert.equal(await p.locator("#disease-summary").isVisible(), true);
    assert.equal(await p.locator(".disease-cards").evaluate(el => getComputedStyle(el).display), "grid");
    assert.equal(await p.locator("#surveillance-signals").isVisible(), true);
    assert.doesNotMatch(await p.locator(".metrics").innerText(), /Cases and events|112,370/);
    assert.match(await p.locator(".metrics").innerText(), /Completeness/);
    assert.doesNotMatch(await p.locator("#trendPanel").innerText(), /112,370|Cases and events/);
    const options = await p.locator("#trendMetric option").allTextContents();
    assert.ok(!options.some(x => /cases|deaths|events/i.test(x)));
  });

  await test("measles doubling remains visible while malaria falls", async p => {
    await load(p);
    const malaria = diseaseRow(p, "Malaria"), measles = diseaseRow(p, "Measles");
    assert.equal(await malaria.getByRole("cell", { name: "850", exact: true }).count(), 1);
    assert.equal(await measles.getByRole("cell", { name: "20", exact: true }).count(), 1);
    assert.match(await measles.innerText(), /100(?:\.0)?%/);
    assert.match(await malaria.innerText(), /[−-]/);
    assert.doesNotMatch(await p.locator(".metrics").innerText(), /870/);
    const signals = await p.locator("#surveillance-signals").innerText();
    assert.match(signals, /Measles/);
    assert.match(signals, /classification/i);
    const result = await p.evaluate(() => surveillanceSignals().find(s => s.name === "Measles").rule);
    assert.equal(result.status, "review");
    assert.equal(result.thresholdMet, null);
    await p.locator(".signal-item").filter({ has: p.getByRole("button", { name: "Measles", exact: true }) }).getByRole("button", { name: "View affected local units", exact: true }).click();
    assert.match(await p.getByRole("dialog").innerText(), /Wasama/);
    await p.getByRole("dialog").getByRole("button", { name: "Close", exact: true }).click();
  });

  await test("week and area filters recompute each disease", async p => {
    await load(p);
    await p.getByRole("combobox", { name: "Week ending period", exact: true }).selectOption("2026-W48");
    assert.equal(await diseaseRow(p, "Measles").getByRole("cell", { name: "10", exact: true }).count(), 1);
    await p.getByRole("combobox", { name: "Week ending period", exact: true }).selectOption("2026-W49");
    await p.getByRole("combobox", { name: "Region or city", exact: true }).selectOption("Central Ethiopia");
    assert.equal(await diseaseRow(p, "Malaria").getByRole("cell", { name: "50", exact: true }).count(), 1);
    assert.doesNotMatch(await p.locator("#surveillance-signals").innerText(), /Wasama/);
    await p.getByRole("combobox", { name: "Region or city", exact: true }).selectOption("Afar");
    assert.equal(await diseaseRow(p, "Measles").getByRole("cell", { name: "20", exact: true }).count(), 1);
    const affected = await p.evaluate(() => surveillanceSignals().find(s => s.name === "Measles").locations);
    assert.deepEqual(affected.map(r => r.location), [["Afar", "Kilbati (Zone 2)", "Wasama"]]);
  });

  await test("missing and explicit zero counts do not become outbreak signals", async p => {
    await load(p);
    await choose(p, "Cholera");
    assert.equal(await p.evaluate(() => model.now.cases), 0);
    assert.equal(await p.evaluate(() => model.now.valid), 1);
    assert.equal(await p.evaluate(() => model.now.expected), 2);
    const text = await p.locator("#surveillance-signals").innerText();
    assert.match(text, /1 \/ 2 counts usable/);
    const result = await p.evaluate(() => surveillanceSignals().find(s => s.name === "Cholera"));
    assert.equal(result.rule.status, "insufficient_data");
    assert.equal(result.rule.needsReview, false);
    assert.deepEqual(result.locations, []);
    assert.doesNotMatch(text, /threshold reached/i);
    await p.getByRole("combobox", { name: "Region or city", exact: true }).selectOption("Central Ethiopia");
    assert.equal(await p.evaluate(() => model.now.cases), null);
    assert.match(await p.locator("#surveillance-signals").innerText(), /missing|unavailable|unusable|no usable/i);
  });

  await test("disease summary opens the selected disease in the same scope", async p => {
    await load(p);
    await p.getByRole("combobox", { name: "Region or city", exact: true }).selectOption("Afar");
    await diseaseRow(p, "Measles").getByRole("button", { name: "Measles", exact: true }).click();
    assert.equal(await p.getByRole("combobox", { name: "Condition", exact: true }).inputValue(), "Measles");
    assert.equal(await p.getByRole("combobox", { name: "Region or city", exact: true }).inputValue(), "Afar");
    assert.equal(await p.getByRole("combobox", { name: "Week ending period", exact: true }).inputValue(), "2026-W49");
    assert.equal(await p.evaluate(() => model.now.cases), 20);
    assert.match(await p.locator(".metrics").innerText(), /20/);
  });

  await test("aggregate forecasts and bulletins require an explicit condition", async p => {
    for (const name of ["Forecasts", "Bulletins"]) {
      await nav(p, name);
      assert.equal(await p.locator("#single-condition-gate").isVisible(), true);
      assert.equal(await p.locator(".fc-card,.paper,#fc-form").count(), 0);
      const exportButton = p.getByRole("button", { name: name === "Forecasts" ? "Export forecasts" : "Print / Save PDF", exact: true });
      assert.ok(await exportButton.count() === 0 || !await exportButton.isEnabled());
    }
    await choose(p, "Malaria");
    assert.equal(await p.locator("#single-condition-gate").count(), 0);
    assert.ok(await p.locator(".paper").count() > 0);
  });

  await test("Ask EpiWatch blocks combined case counts but allows disease counts and quality", async p => {
    await load(p);
    await nav(p, "Intelligence");
    async function ask(question) {
      await p.getByRole("searchbox", { name: "Question about aggregate reports", exact: true }).fill(question);
      await p.getByRole("button", { name: "Ask", exact: true }).click();
    }
    for (const question of ["How many cases?", "How many deaths?"]) {
      await ask(question);
      assert.match(await p.locator("#askResult").innerText(), /Choose one indicator/);
      assert.equal(await p.locator("#askResult table").count(), 0);
      assert.equal(await p.evaluate(() => askAudit), null);
    }
    await ask("How many malaria cases?");
    assert.doesNotMatch(await p.locator("#askResult").innerText(), /Choose one indicator/);
    assert.equal(await p.locator("#askResult .big").innerText(), "850");
    assert.equal(await p.evaluate(() => askAudit.indicators[0].en), "Malaria");
    assert.equal(await p.getByRole("combobox", { name: "Condition", exact: true }).inputValue(), "All conditions");
    await ask("Which regions had the lowest completeness?");
    assert.doesNotMatch(await p.locator("#askResult").innerText(), /Choose one indicator/);
    assert.equal(await p.evaluate(() => askAudit.metric), "completeness");
    assert.equal(await p.locator("#askResult tbody tr").count(), 2);
  });

  await test("monthly bulletin gate keeps the displayed cutoff when choosing a disease", async p => {
    await choose(p, "Malaria");
    await nav(p, "Bulletins");
    await p.getByRole("combobox", { name: "Report length", exact: true }).selectOption("month");
    const cutoff = await p.evaluate(() => model.cutoff);
    await choose(p, "All conditions");
    assert.equal(await p.locator("#single-condition-gate").isVisible(), true);
    await p.locator("#disease-summary .disease-cards").getByRole("button", { name: "Measles", exact: true }).click();
    assert.equal(await p.getByRole("combobox", { name: "Week ending period", exact: true }).inputValue(), cutoff);
    assert.equal(await p.evaluate(() => model.cutoff), cutoff);
    assert.equal(await p.evaluate(() => monthly), false);
    assert.equal(await p.getByRole("combobox", { name: "Condition", exact: true }).inputValue(), "Measles");
  });

  await test("all priorities decisions do not rank aggregate disease declines", async p => {
    await nav(p, "Decisions");
    assert.equal(await p.locator("#surveillance-signals").isVisible(), true);
    assert.doesNotMatch(await p.locator(".pr-panel").innerText(), /Epidemiological review|Ridge 1,081/);
    const types = await p.evaluate(() => prItems.map(r => r.kind));
    assert.ok(types.every(k => k === 1), JSON.stringify(types));
  });

  await test("forecast skill is labelled separately from data eligibility", async p => {
    await choose(p, "Malaria");
    await nav(p, "Forecasts");
    const content = await p.locator("main").innerText();
    assert.match(content, /skill|lower historical error|baseline/i);
    assert.match(content, /eligib|sufficient data/i);
    const result = await p.evaluate(() => ({ f: model.forecast.results[horizon - 1], skill: forecastSkill(model.forecast.results[horizon - 1]) }));
    assert.ok(result.f.ok);
    assert.ok(content.includes(result.skill.label), result.skill.label);
    await p.locator('.fc-card[data-act="horizon-4"]').click();
    const next = await p.evaluate(() => forecastSkill(model.forecast.results[horizon - 1]));
    assert.ok((await p.locator("main").innerText()).includes(next.label), next.label);
  });

  await test("signal exports retain classification limits and rule provenance", async p => {
    await load(p);
    const dl = p.waitForEvent("download");
    await p.getByRole("button", { name: "Export signal evidence", exact: true }).click();
    const file = await dl;
    const text = await fs.readFile(await file.path(), "utf8");
    assert.deepEqual(text.replace(/^\uFEFF/, "").split(/\r?\n/)[0].split(",").map(x => x.replace(/^"|"$/g, "")), [
      "Dataset", "Source version", "Week", "Indicator", "Region", "Zone", "Local unit", "Count",
      "Case classification", "Assessment", "Rule ID", "Rule version", "Guideline", "Limitations",
      "Alert threshold", "Action threshold", "Action assessment",
    ]);
    assert.match(text, /5 suspected cases or 3 confirmed cases/);
    assert.match(text, /Monthly action threshold not assessed/);
    assert.match(text, /Rule ID/);
    assert.match(text, /Rule version/);
    assert.match(text, /phem-2022-measles/);
    assert.match(text, /Unspecified/);
    assert.match(text, /Wasama/);
    assert.match(text, /case classification unavailable/);
    assert.doesNotMatch(text, /Suspected-case alert threshold met/);
  });

  await test("insufficient history cannot imply forecast skill", async p => {
    await load(p);
    await choose(p, "Malaria");
    await nav(p, "Forecasts");
    assert.equal(await p.evaluate(() => model.forecast.results[horizon - 1].ok), false);
    assert.match(await p.locator("main").innerText(), /insufficient|withheld|not eligible/i);
    assert.match(await p.locator(".fc-skill").innerText(), /Insufficient evaluation/);
    assert.equal(await p.evaluate(() => forecastSkill(model.forecast.results[horizon - 1]).evaluated), false);
    assert.doesNotMatch(await p.locator(".fc-skill").innerText(), /Lower historical error than last count|No demonstrated skill over last count/);
  });
  console.log(`\n${passed} passed; ${failed} failed. Artifacts: ${out}`);
})().catch(e => { failed++; console.error(e); }).finally(async () => { await browser?.close(); server?.close(); process.exitCode = failed ? 1 : 0; });
