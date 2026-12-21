// Optional diagnostic: compare cold loads against an archived baseline checkout.
// Not a pass/fail speed threshold and not part of the normal test suite.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");
const zlib = require("node:zlib");
const baseline = process.env.BASELINE_DIR;
if (!baseline) {
  console.error("Set BASELINE_DIR to the baseline's epiwatch/ directory. See tests/README.md.");
  process.exit(1);
}
const out = path.resolve(process.env.TEST_OUTPUT || path.join(__dirname, "output/performance"));
const cases = [["baseline", path.resolve(baseline)], ["updated", path.resolve(__dirname, "..")]];
const results = [];
async function serve(root) {
  const server = http.createServer(async (req, res) => {
    try {
      let pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      if (pathname.endsWith("/")) pathname += "index.html";
      const file = path.resolve(root, "." + pathname);
      if (!file.startsWith(root + path.sep)) throw Error("Invalid path");
      let body = await fs.readFile(file);
      res.setHeader("Content-Type", ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2" })[path.extname(file)] || "application/octet-stream");
      if (/\.(html|js|css|json)$/.test(file)) {
        body = zlib.gzipSync(body);
        res.setHeader("Content-Encoding", "gzip");
      }
      res.setHeader("Content-Length", body.length);
      res.end(body);
    } catch { res.statusCode = 404; res.end("Not found"); }
  });
  await new Promise((resolve, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", resolve); });
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}
async function measure(browser, name, run, url) {
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1280, height: 900 } });
  try {
    const page = await context.newPage(), cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    // 150 ms network latency, 1.6 Mbps down / 750 Kbps up, no CPU throttling.
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
    const failures = [];
    page.on("pageerror", error => failures.push(error.message));
    page.on("response", response => { if (response.status() >= 400) failures.push(response.status() + " " + response.url()); });
    page.on("requestfailed", request => failures.push(request.url() + " " + request.failure()?.errorText));
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.getByRole("heading", { name: "Surveillance overview", exact: true }).waitFor({ timeout: 15000 });
    const ready = await page.evaluate(() => performance.now());
    await page.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 15000 });
    const metrics = await page.evaluate(() => ({
      fcp: performance.getEntriesByType("paint").find(entry => entry.name === "first-contentful-paint")?.startTime,
      resources: performance.getEntriesByType("resource").map(entry => ({ name: new URL(entry.name).pathname, transfer: entry.encodedBodySize, initiator: entry.initiatorType })),
      html: performance.getEntriesByType("navigation")[0].encodedBodySize,
      fonts: [...document.fonts].map(font => ({ family: font.family, weight: font.weight, status: font.status }))
    }));
    if (!Number.isFinite(metrics.fcp)) throw Error("First contentful paint was not recorded.");
    const result = { name, run, readyMs: Math.round(ready), fcpMs: Math.round(metrics.fcp), htmlBytes: metrics.html, transferBytes: metrics.html + metrics.resources.reduce((sum, resource) => sum + resource.transfer, 0), resources: metrics.resources, fonts: metrics.fonts, failures };
    results.push(result);
    console.log(JSON.stringify(result));
    if (failures.length) throw Error("Page or asset errors occurred; timings are not a valid comparison.");
  } finally { await context.close(); }
}
(async () => {
  await fs.mkdir(out, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  try {
    for (const [name, root] of cases.filter(([name]) => !process.env.PERF_CASE || name === process.env.PERF_CASE)) {
      const { server, url } = await serve(root);
      try { for (let run = 1; run <= 3; run++) await measure(browser, name, run, url); }
      finally { await new Promise(resolve => server.close(resolve)); }
    }
  } finally {
    await browser.close();
    await fs.writeFile(path.join(out, "results.json"), JSON.stringify(results, null, 2));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
