import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePrice, safeParsePrice, loadBookingName } from "./errors.js";

test("parsePrice returns a number for good input", () => {
  assert.equal(parsePrice("1500"), 1500);
  assert.equal(parsePrice("0"), 0);
});

test("parsePrice throws for bad input", () => {
  assert.throws(() => parsePrice("abc"), { message: "Price must be a number of 0 or more" });
  assert.throws(() => parsePrice("-5"), { message: "Price must be a number of 0 or more" });
});

test("safeParsePrice never throws", () => {
  assert.deepEqual(safeParsePrice("800"), { ok: true, value: 800 });
  assert.deepEqual(safeParsePrice("eight hundred"), {
    ok: false,
    error: "Price must be a number of 0 or more",
  });
});

test("loadBookingName handles a failed request", async () => {
  assert.equal(await loadBookingName(2), "Kamau");
  assert.equal(await loadBookingName(42), "Unknown booking");
});
