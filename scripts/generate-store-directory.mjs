#!/usr/bin/env node
/**
 * Writes src/data/storeDirectory.json: every live oBizee store that has products, for the
 * A–Z list on /shops (obizee-ops#505). This script is the file's ONLY writer.
 *
 * WHY. Google finds a store subdomain mostly through links, and ~200 of the stores had none
 * from obizee.com: the homepage wall and /shops carried a hand-picked 77, frozen on 2026-10-15.
 *
 * SOURCE. OM-backend's public GET /storefront-runtime/store-directory (obizee-ops#520), which applies the
 * same rule as its storefront sitemap index: website live, claimed, not an internal test store, at
 * least one visible product, not moved to its own domain. One public read-only request.
 * The /shops page refreshes from the same endpoint in the browser, so this file is only the
 * build-time copy that ships in the static HTML.
 *
 * RUNS from `prebuild`, so each Amplify build ships a fresh list at zero request-time cost
 * (output: export). If OM is unreachable, or answers for fewer than half the stores, it keeps
 * the committed file and exits 0: a build must never fail, or publish a shrunken list,
 * because the API restarted.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const API = process.env.OBIZEE_STOREFRONT_API || "https://prod.obizee.com/storefront-runtime";
const OUT = fileURLToPath(new URL("../src/data/storeDirectory.json", import.meta.url));
const TIMEOUT_MS = 8000;

const log = (message) => process.stdout.write(`[store-directory] ${message}\n`);

async function fetchText(url, attempts = 2) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (res.ok) return await res.text();
      lastError = new Error(`HTTP ${res.status}`);
      if (res.status < 500) break;
    } catch (error) {
      lastError = error;
    }
    await new Promise((r) => setTimeout(r, 500 * (i + 1)));
  }
  throw lastError;
}

async function main() {
  let committed = [];
  try {
    committed = JSON.parse(await readFile(OUT, "utf8")).stores ?? [];
  } catch {
    committed = [];
  }

  let stores;
  try {
    stores = JSON.parse(await fetchText(`${API}/store-directory`)).stores;
  } catch (error) {
    log(`store directory unreachable (${error.message}); keeping the committed ${committed.length} stores`);
    return;
  }
  if (!Array.isArray(stores) || stores.length < committed.length / 2) {
    log(`store directory answered ${Array.isArray(stores) ? stores.length : "nothing"}; keeping the committed ${committed.length} stores`);
    return;
  }
  await writeFile(OUT, `${JSON.stringify({ source: `${API}/store-directory`, stores }, null, 2)}\n`);
  log(`wrote ${stores.length} stores`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    // Never fail the build over the directory: the committed file still ships.
    log(`failed (${error.message}); keeping the committed file`);
  });
}
