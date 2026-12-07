import { test } from "node:test";
import assert from "node:assert/strict";
import { sortByPrice, sortByDate, daysUntil } from "./sorting-dates.js";

test("sortByPrice puts the cheapest first and keeps the original order", () => {
  const services = [
    { name: "Braids", priceKsh: 2500 },
    { name: "Haircut", priceKsh: 300 },
    { name: "Manicure", priceKsh: 800 },
  ];
  assert.deepEqual(sortByPrice(services).map((s) => s.name), ["Haircut", "Manicure", "Braids"]);
  assert.equal(services[0].name, "Braids", "the original array was sorted in place");
});

test("sortByDate puts the earliest booking first", () => {
  const bookings = [
    { id: 1, date: "2026-04-02" },
    { id: 2, date: "2026-03-30" },
    { id: 3, date: "2026-12-01" },
  ];
  assert.deepEqual(sortByDate(bookings).map((b) => b.id), [2, 1, 3]);
  assert.equal(bookings[0].id, 1, "the original array was sorted in place");
});

test("daysUntil counts whole days", () => {
  assert.equal(daysUntil("2026-03-20", "2026-03-14"), 6);
  assert.equal(daysUntil("2026-03-01", "2026-02-27"), 2);
  assert.equal(daysUntil("2026-03-14", "2026-03-14"), 0);
});
