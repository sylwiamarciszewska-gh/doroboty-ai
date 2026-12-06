import { test, expect } from "@playwright/test";
import { readFile, mkdtemp, mkdir, cp, writeFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { initialState } from "../../src/features/prototype/model";
import { STORAGE_KEY } from "../../src/features/prototype/storage";

test("downloaded export restores all scenario data in an independent browser context", async ({
  page,
  browser,
}) => {
  const state = initialState();
  // Use the fixture identity rather than relying on a display label.
  state.activePersonId = state.people.find(
    (p) => p.role === "employer" && p.companyId === state.applications[0].companyId,
  )!.id;
  state.applications[0].stage = "reviewed";
  state.applications[0].events.push({
    stage: "reviewed",
    at: "2026-12-04T10:00:00.000Z",
    note: "Syntetyczna notatka do próby odtworzenia.",
  });
  state.saved = [{ candidateId: "candidate-anna", jobId: state.jobs[0].id }];
  await page.addInitScript(
    ({ key, value }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(value));
    },
    { key: STORAGE_KEY, value: state },
  );
  await page.goto("/#/app/settings");
  const waiting = page.waitForEvent("download");
  await page.getByRole("button", { name: "Eksportuj dane", exact: true }).click();
  const download = await waiting;
  const file = (await download.path())!;
  expect(JSON.parse(await readFile(file, "utf8"))).toEqual(state);
  const recovery = await browser.newContext();
  try {
    const restored = await recovery.newPage();
    await restored.goto("http://127.0.0.1:3106/#/app/settings");
    await restored.getByLabel("Importuj plik scenariusza").setInputFiles(file);
    await restored.getByRole("button", { name: "Importuj", exact: true }).click();
    await expect
      .poll(() => restored.evaluate((key) => JSON.parse(localStorage.getItem(key)!), STORAGE_KEY))
      .toEqual(state);
    await restored.reload();
    expect(
      await restored.evaluate((key) => JSON.parse(localStorage.getItem(key)!), STORAGE_KEY),
    ).toEqual(state);
    await restored.goto("http://127.0.0.1:3106/#/app/kandydaci/application-example");
    await expect(
      restored.getByText("Syntetyczna notatka do próby odtworzenia.", { exact: true }),
    ).toBeVisible();
  } finally {
    await recovery.close();
  }
});

test("diagnostics keep only bounded codes and exclude scenario or error text", async ({ page }) => {
  await page.goto("/#/app/settings");
  await page.evaluate(() => {
    for (let n = 0; n < 45; n++)
      window.dispatchEvent(
        new ErrorEvent("error", {
          message: "PRIVATE_CV_NOTE_SHOULD_NEVER_LEAK",
          filename: "https://example.test/PRIVATE_URL",
        }),
      );
  });
  const waiting = page.waitForEvent("download");
  await page.getByRole("button", { name: "Pobierz raport techniczny", exact: true }).click();
  const report = JSON.parse(await readFile((await (await waiting).path())!, "utf8"));
  expect(Object.keys(report).sort()).toEqual(["build", "events", "format", "generatedAt"]);
  expect(report.events).toHaveLength(30);
  for (const event of report.events) {
    expect(Object.keys(event).sort()).toEqual(["at", "code"]);
    expect(event.code).toBe("runtime-error");
  }
  expect(JSON.stringify(report)).not.toContain("PRIVATE_");
  expect(report.build).toMatch(/^index-[\w-]+\.js$/);
});

test("isolated static rollback preserves version-one browser data under a project subpath", async ({
  browser,
}) => {
  const folder = await mkdtemp(path.join(tmpdir(), "doroboty-rollback-"));
  const stable = path.join(folder, "stable");
  const broken = path.join(folder, "candidate");
  await cp(path.resolve("dist"), stable, { recursive: true });
  await mkdir(broken);
  await writeFile(
    path.join(broken, "index.html"),
    "<!doctype html><p>Isolated rehearsal candidate unavailable</p>",
  );
  let active = stable;
  const types: Record<string, string> = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".pdf": "application/pdf",
    ".woff2": "font/woff2",
  };
  const server = createServer(async (req, res) => {
    try {
      const request = new URL(req.url!, "http://localhost").pathname;
      const relative = decodeURIComponent(request.replace(/^\/demo\//, "")) || "index.html";
      const file = path.resolve(active, relative);
      if (!file.startsWith(active + path.sep)) throw new Error("Invalid path");
      const bytes = await readFile(file);
      res.writeHead(200, {
        "Content-Type": types[path.extname(file)] ?? "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(bytes);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Missing rehearsal server");
  const url = `http://127.0.0.1:${address.port}/demo/`;
  console.log(`Rollback rehearsal environment: ${url}; retained assets: ${stable}`);
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto(url + "#/auth/sign-in");
    await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska", exact: true }).click();
    await page.goto(url + "#/app/kandydaci/application-example");
    await expect(page.getByText("Przykład demonstracyjny", { exact: false })).toBeVisible();
    await page
      .getByLabel("Notatka rekrutacyjna (widoczna pracodawcy)")
      .fill("Syntetyczna notatka zachowana po rollbacku");
    await page.getByRole("button", { name: "W przeglądzie", exact: true }).click();
    const saved = await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
    active = broken;
    await page.reload();
    await expect(page.getByText("Isolated rehearsal candidate unavailable")).toBeVisible();
    active = stable;
    await page.reload();
    await expect(page.getByRole("tab", { name: "Decyzja", exact: true })).toBeVisible();
    await expect(
      page.getByText("Syntetyczna notatka zachowana po rollbacku", { exact: true }),
    ).toBeVisible();
    expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBe(saved);
    await page.getByRole("tab", { name: "CV", exact: true }).click();
    await expect(page.getByRole("img", { name: "Podgląd CV (PDF)", exact: true })).toHaveJSProperty(
      "naturalWidth",
      1440,
    );
  } finally {
    await context.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await rm(folder, { recursive: true });
  }
});
