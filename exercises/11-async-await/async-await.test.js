import { test } from "node:test";
import assert from "node:assert/strict";
import { loadServiceNames, cheapestService, canAfford } from "./async-await.js";

test("loadServiceNames waits for the data", async () => {
  assert.deepEqual(await loadServiceNames(), ["Braids", "Haircut", "Manicure"]);
});

test("cheapestService finds the lowest price", async () => {
  assert.equal(await cheapestService(), "Haircut");
});

test("canAfford compares the balance with the price", async () => {
  assert.equal(await canAfford("0712345678", "Manicure"), true);
  assert.equal(await canAfford("0712345678", "Braids"), false);
});
