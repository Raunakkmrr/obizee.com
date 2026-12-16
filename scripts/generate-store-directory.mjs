#!/usr/bin/env node
/**
 * Writes src/data/storeDirectory.json: every live oBizee store that has products, for the
 * A–Z list on /shops (obizee-ops#505). This script is the file's ONLY writer.
 *
 * WHY. Google finds a store subdomain mostly through links, and ~200 of the stores had none
 * from obizee.com: the homepage wall and /shops carried a hand-picked 77, frozen on 2026-10-15.
 *
 * SOURCE. OM-backend's public storefront sitemap index, which already applies every rule for
 * "should Google see this store": website live, claimed, not an internal test store, at least
 * one visible product, not moved to its own domain. Names come from the public store lookup.
 * Both are public, read-only endpoints; no credentials.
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
const CONCURRENCY = 6;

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

/** Subdomains in the sitemap index, in order. Pure. */
export function subdomainsFromIndex(xml) {
  const subs = [];
  for (const match of xml.matchAll(/<loc>https:\/\/([a-z0-9-]+)\.obizee\.com\/sitemap\.xml<\/loc>/g)) {
    if (!subs.includes(match[1])) subs.push(match[1]);
  }
  return subs;
}

/** One directory entry from the public store lookup. Pure. */
export function entryFrom(subDomain, payload) {
  const data = payload?.data ?? payload ?? {};
  const name = String(data.businessName || "").trim() || subDomain;
  const city = String(data.businessCity || "").trim();
  const state = String(data.businessState || "").trim();
  return { subDomain, name, ...(city ? { city } : {}), ...(state ? { state } : {}) };
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next;
      next += 1;
      out[i] = await fn(items[i]);
    }
  });
  await Promise.all(workers);
  return out;
}

async function main() {
  let committed = [];
  try {
    committed = JSON.parse(await readFile(OUT, "utf8")).stores ?? [];
  } catch {
    committed = [];
  }

  let subs;
  try {
    subs = subdomainsFromIndex(await fetchText(`${API}/sitemap-index.xml`));
  } catch (error) {
    log(`sitemap index unreachable (${error.message}); keeping the committed ${committed.length} stores`);
    return;
  }
  if (subs.length === 0) {
    log(`sitemap index listed no stores; keeping the committed ${committed.length} stores`);
    return;
  }

  const entries = await mapLimit(subs, CONCURRENCY, async (sub) => {
    try {
      return entryFrom(sub, JSON.parse(await fetchText(`${API}/users/subdomain/${sub}`)));
    } catch {
      return null;
    }
  });
  const stores = entries.filter(Boolean);
  if (stores.length < subs.length / 2) {
    log(`only ${stores.length} of ${subs.length} stores answered; keeping the committed ${committed.length} stores`);
    return;
  }
  stores.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
  await writeFile(OUT, `${JSON.stringify({ source: `${API}/sitemap-index.xml`, stores }, null, 2)}\n`);
  log(`wrote ${stores.length} stores (${subs.length - stores.length} lookups failed)`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    // Never fail the build over the directory: the committed file still ships.
    log(`failed (${error.message}); keeping the committed file`);
  });
}
