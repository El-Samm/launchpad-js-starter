import { test } from "node:test";
import assert from "node:assert/strict";
import { serviceNames, priceLabels, withVat } from "./map.js";

const services = [
  { name: "Braids", priceKsh: 2500 },
  { name: "Haircut", priceKsh: 300 },
];

test("serviceNames returns just the names", () => {
  assert.deepEqual(serviceNames(services), ["Braids", "Haircut"]);
  assert.deepEqual(serviceNames([]), []);
});

test("priceLabels returns one label per service", () => {
  assert.deepEqual(priceLabels(services), ["Braids - KSh 2500", "Haircut - KSh 300"]);
});

test("withVat adds priceWithVat without changing the input", () => {
  assert.deepEqual(withVat(services), [
    { name: "Braids", priceKsh: 2500, priceWithVat: 2900 },
    { name: "Haircut", priceKsh: 300, priceWithVat: 348 },
  ]);
  assert.equal(services[0].priceWithVat, undefined, "the original objects were changed");
});
