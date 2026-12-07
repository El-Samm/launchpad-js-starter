import { test } from "node:test";
import assert from "node:assert/strict";

// We load the file this way so you get a clear message instead of a crash.
const mod = await import("./modules.js");

test("SHOP_NAME is a named export", () => {
  assert.equal(mod.SHOP_NAME, "Mama Njeri's Salon");
});

test("priceOf is a named export that uses the imported data", () => {
  assert.equal(typeof mod.priceOf, "function", "priceOf is not exported");
  assert.equal(mod.priceOf("Manicure"), 800);
  assert.equal(mod.priceOf("Massage"), null);
});

test("receipt is the default export", () => {
  assert.equal(typeof mod.default, "function", "there is no default export");
  assert.equal(mod.default("Haircut"), "Mama Njeri's Salon: Haircut KSh 300");
});
