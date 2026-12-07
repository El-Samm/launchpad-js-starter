import { test } from "node:test";
import assert from "node:assert/strict";
import { addVat, applyDiscount, priceAfterDiscountWithVat } from "./functions.js";

test("addVat adds 16% and rounds", () => {
  assert.equal(addVat(1000), 1160);
  assert.equal(addVat(250), 290);
  assert.equal(addVat(99), 115);
});

test("applyDiscount takes off a percent", () => {
  assert.equal(applyDiscount(2000, 10), 1800);
  assert.equal(applyDiscount(500, 0), 500);
  assert.equal(applyDiscount(333, 50), 167);
});

test("priceAfterDiscountWithVat uses both functions", () => {
  assert.equal(priceAfterDiscountWithVat(2000, 10), 2088);
});
