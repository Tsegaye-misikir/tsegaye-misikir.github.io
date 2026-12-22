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
      "Alert threshold", "Action threshold", "Action assessment", "Conflicting submitted counts",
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

  const place = "Afar,Kilbati (Zone 2),Wasama";
  const headline = p => p.locator("#surveillance-signals > p strong").first().innerText();

  await test("all priorities lists every positive single-event indicator and states rule coverage", async p => {
    const shown = await p.evaluate(() => surveillanceSignals().filter(s => s.rule.needsReview).map(s => s.name));
    for (const name of ["Dengue fever", "COVID-19", "Chikungunya", "Maternal death", "Perinatal death", "Rabies", "Adverse events following immunization", "Cholera"]) assert.ok(shown.includes(name), name);
    assert.equal(await headline(p), shown.length + " indicators need review.");
    assert.match(await p.locator("#signal-coverage").innerText(), /19 of 36 national indicators/);
    assert.match(await p.locator("#signal-unruled").innerText(), /Brucellosis/);
    assert.equal(await p.locator("#signal-other").evaluate(d => d.open), false);
    await choose(p, "Brucellosis");
    assert.match(await p.locator("#surveillance-signals").innerText(), /No rule configured.*does not imply/s);
  });

  await test("a positive Ebola report appears under all priorities without entering national totals", async p => {
    await load(p, [`2026-W30,${place},Ebola disease,2,1,On time`, `2026-W30,${place},Cholera,0,0,On time`, `2026-W30,${place},Measles,0,0,On time`]);
    assert.equal(await headline(p), "1 indicator needs review.");
    assert.match(await p.locator("#surveillance-signals").innerText(), /Ebola disease[\s\S]*2 reported cases[\s\S]*under viral hemorrhagic fever/);
    assert.equal(await p.evaluate(() => model.now.expected), 2);
    await choose(p, "Ebola disease");
    assert.match(await p.locator(".condition-note").innerText(), /Immediate notification/);
    // One national indicator leaves no All priorities view; the signal must still show.
    await load(p, [`2026-W30,${place},Ebola disease,2,1,On time`, `2026-W30,${place},Cholera,0,0,On time`]);
    assert.equal(await p.evaluate(() => condition), "Cholera");
    await p.locator("#signal-hidden").getByRole("button", { name: "Ebola disease", exact: true }).click();
    assert.equal(await p.evaluate(() => condition), "Ebola disease");
  });

  await test("conflicting positive submissions request review and stay out of the count", async p => {
    await load(p, [`2026-W30,${place},Cholera,3,0,On time`, `2026-W30,${place},Cholera,5,1,On time`, `2026-W30,${place},Measles,0,0,On time`]);
    assert.equal(await headline(p), "1 indicator needs review.");
    const s = await p.evaluate(() => surveillanceSignals().find(s => s.name === "Cholera"));
    assert.equal(s.cases, null);
    assert.equal(s.conflicts, 1);
    assert.deepEqual(s.locations[0].submitted, ["cases 3, deaths 0", "cases 5, deaths 1"]);
    await p.getByRole("button", { name: "View affected local units", exact: true }).click();
    assert.match(await p.getByRole("dialog").innerText(), /submitted cases 3, deaths 0; cases 5, deaths 1/);
  });

  await test("conflicting zero or missing submissions do not create a signal", async p => {
    await load(p, [`2026-W30,${place},Cholera,0,0,On time`, `2026-W30,${place},Cholera,,,Missing`, `2026-W30,${place},Measles,0,0,On time`]);
    assert.equal(await headline(p), "0 indicators need review.");
  });

  await test("Back and Forward stay inside the dashboard and restore the view and filters", async p => {
    await choose(p, "Malaria");
    await nav(p, "Data quality");
    await nav(p, "Bulletins");
    await p.goBack();
    await p.waitForFunction(() => view === "quality");
    assert.equal(await p.evaluate(() => condition), "Malaria");
    await p.goBack();
    await p.waitForFunction(() => view === "overview");
    await p.goForward();
    await p.waitForFunction(() => view === "quality");
    await p.goForward();
    await p.waitForFunction(() => view === "bulletins");
    const before = await p.evaluate(() => history.length);
    await p.getByRole("combobox", { name: "Week ending period", exact: true }).selectOption("2026-W45");
    assert.equal(await p.evaluate(() => history.length), before);
  });

  await test("Back keeps an imported dataset and leaving it asks for confirmation", async p => {
    assert.equal(await p.evaluate(() => unsavedWork()), false);
    await nav(p, "Data quality");
    await load(p);
    await nav(p, "Decisions");
    await p.goBack();
    await p.waitForFunction(() => view === "overview");
    assert.equal(await p.evaluate(() => demo), false);
    let asked = 0;
    p.on("dialog", d => { asked += d.type() === "beforeunload"; return d.accept(); });
    await p.reload({ waitUntil: "domcontentloaded" });
    assert.equal(asked, 1);
  });

  await test("unusable submissions are shown as entered, never as zero", async p => {
    const submitted = async data => { await load(p, [...data, "Measles,0,0,On time"].map(x => `2026-W30,${place},${x}`)); return p.evaluate(() => surveillanceSignals().find(s => s.name === "Cholera").locations.map(l => l.submitted)); };
    assert.deepEqual(await submitted(["Cholera,,,Missing", "Cholera,5,0,On time"]), [["missing", "cases 5, deaths 0"]]);
    assert.deepEqual(await submitted(["Cholera,2,7,On time"]), [["cases 2, deaths 7"]]);
    assert.deepEqual(await submitted(["Cholera,,3,On time"]), [["cases blank, deaths 3"]]);
    assert.deepEqual(await submitted(["Cholera,-5,0,On time", "Cholera,3,0,On time"]), [["cases -5, deaths 0", "cases 3, deaths 0"]]);
    assert.deepEqual(await submitted(["Cholera,-5,0,On time"]), []);
  });

  await test("reported indicators without a rule show when there is no all priorities view", async p => {
    await load(p, [`2026-W30,${place},Measles,0,0,On time`, `2026-W30,${place},Pandemic influenza A (H1N1),4,0,On time`]);
    assert.equal(await p.evaluate(() => condition), "Measles");
    assert.match(await p.locator("#signal-unruled").innerText(), /Pandemic influenza A[\s\S]*\(4\)/);
  });

  await test("Back steps through imported areas without exposing them in the URL", async p => {
    await load(p);
    const region = p.getByRole("combobox", { name: "Region or city", exact: true });
    await region.selectOption("Afar");
    await region.selectOption("Central Ethiopia");
    assert.doesNotMatch(p.url(), /Afar|Central/);
    await p.goBack();
    await p.waitForFunction(() => area[0] === "Afar");
    assert.equal(await region.inputValue(), "Afar");
    await p.goBack();
    await p.waitForFunction(() => area.length === 0);
    await p.goForward();
    await p.waitForFunction(() => area[0] === "Afar");
    assert.equal(await p.evaluate(() => demo), false);
  });

  await test("Back across a simulation switch keeps work and a consistent page", async p => {
    const profile = async name => { await p.getByRole("banner").getByRole("button", { name: "Data", exact: true }).click(); await p.locator(`[data-act="${name}"]`).click(); };
    const same = () => p.evaluate(() => [view, location.hash.slice(1).split("?")[0], variedReporting, document.querySelector("nav .active").dataset.act]);
    await nav(p, "Forecasts");
    await profile("varied");
    await choose(p, "Malaria");
    await p.evaluate(() => { intel = "planning"; go("intelligence"); });
    await p.locator("details.plan-deliveries").evaluate(d => { d.open = true; });
    await p.locator("#plan_due_1").fill("5000");
    assert.equal(await p.evaluate(() => unsavedWork()), true);
    await p.goBack();
    await p.waitForFunction(() => view === "forecast");
    await p.goBack();
    // This entry was written for the reference simulation, before Malaria was chosen.
    await p.waitForFunction(() => condition === ALL);
    assert.deepEqual(await same(), ["forecast", "forecast", true, "forecast"]);
    await p.goBack();
    await p.waitForFunction(() => view === "overview");
    assert.deepEqual(await same(), ["overview", "overview", true, "overview"]);
    assert.equal(await p.evaluate(() => sessionWork()), true);
  });

  await test("entered populations count as unsaved work even with a saved copy", async p => {
    await p.evaluate(() => { localStorage.setItem(dcCacheKey(), JSON.stringify(dcSnapshot())); populationRecords = Object.freeze([{ condition: "Malaria" }]); });
    assert.equal(await p.evaluate(() => unsavedWork()), true);
    await p.evaluate(() => { populationRecords = Object.freeze([]); });
    assert.equal(await p.evaluate(() => unsavedWork()), false);
  });

  await test("saved demo work does not ask for confirmation again", async p => {
    await nav(p, "Data quality");
    await p.locator('[data-act^="inspect-"]').first().click();
    await p.locator("dialog select").first().selectOption({ index: 1 });
    await p.getByRole("button", { name: "Save follow-up", exact: true }).click();
    assert.equal(await p.evaluate(() => unsavedWork()), true);
    await nav(p, "Decisions");
    await p.locator('[data-dc="save"]').click();
    assert.equal(await p.evaluate(() => unsavedWork()), false);
  });

  await test("a late delivery cannot hide weeks of supply deficit", async p => {
    const r = await p.evaluate(() => {
      const f = { ok: true, latest: 100, results: [1, 2, 3, 4].map(h => ({ h, week: "2026-W5" + (h - 1), ok: true, prediction: 100, low: 100, high: 100, beatsNaive: true })) };
      const base = { method: "ridge", units: 1, buffer: 0, stock: 0, inbound: 0, deliveries: {}, minutes: 10, hours: 8, capacity: 100, weeks: 4, scenario: "prediction" };
      const run = a => { const { short, peak, late, weeksShort } = planCalculate(f, { ...base, ...a }).find(s => s.key === "prediction"); return { short, peak, late, weeksShort }; };
      return [run({ deliveries: { "2026-W53": 400 } }), run({ stock: 150 }), run({ stock: 400 })];
    });
    assert.deepEqual(r, [
      { short: 0, peak: 300, late: 300, weeksShort: 3 },
      { short: 250, peak: 250, late: 250, weeksShort: 3 },
      { short: 0, peak: 0, late: 0, weeksShort: 0 },
    ]);
    await choose(p, "Malaria");
    await p.evaluate(() => { intel = "planning"; go("intelligence"); });
    assert.match(await p.locator("#planShort").innerText(), /Stock falls short in \d of 4 weeks/);
    await p.locator("#plan_stock").fill("0");
    await p.locator("details.plan-deliveries").evaluate(d => { d.open = true; });
    await p.locator("#plan_due_3").fill("9000000");
    assert.match(await p.locator("#planShort").innerText(), /end of the window: 0 units/);
    assert.doesNotMatch(await p.locator(".plan-bars").innerText(), /^0 supply units/);
  });
  console.log(`\n${passed} passed; ${failed} failed. Artifacts: ${out}`);
})().catch(e => { failed++; console.error(e); }).finally(async () => { await browser?.close(); server?.close(); process.exitCode = failed ? 1 : 0; });
