import { test } from "node:test";
import assert from "node:assert/strict";
import { underBudget, bookingsOn, searchServices } from "./filter.js";

const services = [
  { name: "Braids", priceKsh: 2500 },
  { name: "Haircut", priceKsh: 300 },
  { name: "Manicure", priceKsh: 800 },
];

const bookings = [
  { id: 1, name: "Wanjiru", date: "2026-03-14", status: "booked" },
  { id: 2, name: "Achieng", date: "2026-03-15", status: "booked" },
  { id: 3, name: "Mutua", date: "2026-03-14", status: "cancelled" },
];

test("underBudget keeps services at or below the budget", () => {
  assert.deepEqual(underBudget(services, 800).map((s) => s.name), ["Haircut", "Manicure"]);
  assert.deepEqual(underBudget(services, 100), []);
});

test("bookingsOn keeps bookings for one day", () => {
  assert.deepEqual(bookingsOn(bookings, "2026-03-14").map((b) => b.id), [1, 3]);
  assert.deepEqual(bookingsOn(bookings, "2026-12-25"), []);
});

test("searchServices ignores upper and lower case", () => {
  assert.deepEqual(searchServices(services, "BRA").map((s) => s.name), ["Braids"]);
  assert.deepEqual(searchServices(services, "cu").map((s) => s.name), ["Haircut", "Manicure"]);
  assert.equal(searchServices(services, "").length, 3);
});
