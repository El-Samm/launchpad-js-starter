import { test } from "node:test";
import assert from "node:assert/strict";
import { makeService, describeService, raisePrice } from "./objects.js";

test("makeService builds an object", () => {
  assert.deepEqual(makeService("Braids", 2500, 180), {
    name: "Braids",
    priceKsh: 2500,
    minutes: 180,
  });
});

test("describeService reads the keys", () => {
  const nails = { name: "Manicure", priceKsh: 800, minutes: 45 };
  assert.equal(describeService(nails), "Manicure: KSh 800, 45 minutes");
});

test("raisePrice returns a new object and leaves the old one alone", () => {
  const cut = { name: "Haircut", priceKsh: 300, minutes: 30 };
  const newer = raisePrice(cut, 50);
  assert.deepEqual(newer, { name: "Haircut", priceKsh: 350, minutes: 30 });
  assert.equal(cut.priceKsh, 300, "the original object was changed");
});
