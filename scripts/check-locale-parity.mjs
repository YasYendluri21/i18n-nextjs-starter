#!/usr/bin/env node
/**
 * Locale key-parity check.
 *
 * Flattens every locale file to a set of dotted keys and compares each against
 * the source locale. Any missing or extra key fails the run with a clear diff.
 * Wire this into CI and a new language becomes a config change, not a QA project.
 *
 * Usage: node scripts/check-locale-parity.mjs
 */
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const LOCALES_DIR = join(__dirname, "..", "src", "i18n", "locales");
const SOURCE = "en";

const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? flatten(v, `${prefix}${k}.`)
      : [`${prefix}${k}`]
  );

const load = (code) => JSON.parse(readFileSync(join(LOCALES_DIR, `${code}.json`), "utf8"));

const codes = readdirSync(LOCALES_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""));

const sourceKeys = new Set(flatten(load(SOURCE)));
let failed = false;

for (const code of codes) {
  if (code === SOURCE) continue;
  const keys = new Set(flatten(load(code)));
  const missing = [...sourceKeys].filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !sourceKeys.has(k));

  if (missing.length || extra.length) {
    failed = true;
    console.error(`\n❌ ${code}.json is out of parity with ${SOURCE}.json`);
    if (missing.length) console.error(`   missing (${missing.length}): ${missing.join(", ")}`);
    if (extra.length) console.error(`   extra   (${extra.length}): ${extra.join(", ")}`);
  } else {
    console.log(`✅ ${code}.json — ${keys.size} keys, in parity`);
  }
}

if (failed) {
  console.error("\nLocale parity check failed. Fix the keys above before shipping.\n");
  process.exit(1);
}
console.log("\nAll locales in parity.\n");
