import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const sampleImage = path.join(root, "public/test-subject.png");
const baseUrl = process.env.E2E_BASE_URL || "http://localhost:3000";

function log(step, detail = "") {
  console.log(`✔ ${step}${detail ? ` — ${detail}` : ""}`);
}

function fail(step, detail) {
  console.error(`✘ ${step} — ${detail}`);
  throw new Error(`${step}: ${detail}`);
}

async function getStudio(page) {
  const el = page.getByTestId("pixelclean-studio");
  return {
    stage: await el.getAttribute("data-stage"),
    status: await el.getAttribute("data-status"),
    hasFile: await el.getAttribute("data-has-file"),
    hasResult: await el.getAttribute("data-has-result"),
    format: await el.getAttribute("data-format"),
    busy: await el.getAttribute("data-busy"),
  };
}

async function waitForStage(page, expected, timeout = 180_000) {
  await page.waitForFunction(
    (value) =>
      document.querySelector('[data-testid="pixelclean-studio"]')?.getAttribute(
        "data-stage",
      ) === value,
    expected,
    { timeout },
  );
}

async function run() {
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
  });
  const context = await browser.newContext({
    acceptDownloads: true,
    viewport: { width: 1440, height: 960 },
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("pageerror", (error) => consoleErrors.push(`pageerror: ${error}`));
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(`console: ${message.text()}`);
    }
  });

  try {
    await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 120_000 });
    await page
      .getByTestId("pixelclean-studio")
      .waitFor({ state: "attached", timeout: 60_000 });
    log("Studio mounted", (await getStudio(page)).stage);

    // 1) Upload via native file input (hydration is required)
    await page.locator('input[type="file"]').first().setInputFiles(sampleImage);
    await waitForStage(page, "ready", 30_000);
    let state = await getStudio(page);
    if (state.hasFile !== "1") {
      // Fallback helper if native input events are blocked
      await page.waitForFunction(() => Boolean(window.__PIXELCLEAN__?.loadSample), null, {
        timeout: 20_000,
      });
      await page.evaluate(async () =>
        window.__PIXELCLEAN__.loadSample("/test-subject.png"),
      );
      await waitForStage(page, "ready", 20_000);
      state = await getStudio(page);
    }
    if (state.hasFile !== "1") fail("Upload", JSON.stringify(state));
    log("Upload image", state.status);

    // 2) Remove background
    await page.getByRole("button", { name: "Remove Background" }).click();
    await waitForStage(page, "removing", 20_000);
    log("Background removal started");
    await waitForStage(page, "done", 300_000);
    state = await getStudio(page);
    if (state.hasResult !== "1") {
      fail("Background removal", JSON.stringify(state));
    }
    log("Background removal finished", state.status);
    await page.screenshot({ path: path.join(root, "tmp/e2e-cutout.png") });
    log("Saved screenshot", "tmp/e2e-cutout.png");

    // 3) Open editor
    await page.getByRole("button", { name: "Open editor" }).click();
    await page.getByRole("heading", { name: /Restore|Backdrop|Export/i }).first().waitFor({
      timeout: 10_000,
    });
    log("Editor opened");
    await page.getByRole("button", { name: "Backdrop", exact: true }).click();
    for (const backdrop of ["White", "Graphite", "Brand", "Checker"]) {
      await page.getByRole("button", { name: backdrop, exact: true }).click();
    }
    log("Preview backdrops switched");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);

    // 4) Exports — use studio helper + download button for reliability
    for (const format of ["webp", "jpeg", "png"]) {
      await page.evaluate((nextFormat) => {
        const root = document.querySelector('[data-testid="pixelclean-studio"]');
        // Prefer clicking labeled format buttons in export panel
        const buttons = [...document.querySelectorAll("button")];
        const match = buttons.find((button) => {
          const label = (button.textContent || "").trim();
          if (nextFormat === "png") return /^PNG/i.test(label) && /Transparent/i.test(label);
          if (nextFormat === "webp") return /^WebP/i.test(label);
          return /^JPEG/i.test(label);
        });
        match?.click();
      }, format);

      const [download] = await Promise.all([
        page.waitForEvent("download", { timeout: 120_000 }),
        page.getByRole("button", { name: "Download", exact: true }).click(),
      ]);
      const fileName = download.suggestedFilename();
      await download.saveAs(path.join(root, "tmp", fileName));
      await waitForStage(page, "done", 60_000);
      log(`Downloaded ${format.toUpperCase()}`, fileName);
    }

    // 5) Optimize API
    const optimizeProbe = await page.evaluate(async () => {
      const canvas = document.createElement("canvas");
      canvas.width = 8;
      canvas.height = 8;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#00A3FF";
      ctx.fillRect(0, 0, 8, 8);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      const form = new FormData();
      form.append("image", blob, "probe.png");
      form.append("format", "webp");
      form.append("quality", "90");
      const res = await fetch("/api/optimize", { method: "POST", body: form });
      return {
        status: res.status,
        type: res.headers.get("content-type"),
        size: (await res.arrayBuffer()).byteLength,
        limit: res.headers.get("X-RateLimit-Limit"),
      };
    });
    if (optimizeProbe.status !== 200) fail("Optimize API", JSON.stringify(optimizeProbe));
    log(
      "Optimize API",
      `${optimizeProbe.status} ${optimizeProbe.type} ${optimizeProbe.size}B limit=${optimizeProbe.limit}`,
    );

    // 6) Contact API
    const contact = await page.evaluate(async () => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "E2E Tester",
          email: "tester@example.com",
          subject: "Studio QA",
          message: "Automated contact validation from PixelClean E2E.",
        }),
      });
      return { status: res.status, json: await res.json().catch(() => ({})) };
    });
    if (contact.status !== 200 || !contact.json.ok) {
      fail("Contact API", JSON.stringify(contact));
    }
    log("Contact API", "200 ok");

    // 7) Route smoke
    for (const route of [
      "/about",
      "/contact",
      "/privacy-policy",
      "/terms",
      "/blog",
      "/remove-background",
      "/image-compressor",
      "/transparent-background",
      "/product-photo-editor",
      "/sitemap.xml",
      "/robots.txt",
    ]) {
      const res = await page.request.get(new URL(route, baseUrl).toString());
      if (!res.ok()) fail(`Route ${route}`, `status ${res.status()}`);
      log("Route OK", route);
    }

    if (consoleErrors.length) {
      console.log("\nConsole noise:");
      for (const error of consoleErrors.slice(0, 20)) console.log(`  - ${error}`);
    }

    console.log("\nAll critical studio checks passed.");
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error("\nE2E failed:", error.message);
  process.exit(1);
});
