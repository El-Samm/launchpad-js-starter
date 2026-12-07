import { test } from "node:test";
import assert from "node:assert/strict";
import { findBooking, hasBookingOn, allPaid } from "./find-some.js";

const bookings = [
  { id: 1, name: "Wanjiru", date: "2026-03-14", paid: true },
  { id: 2, name: "Achieng", date: "2026-03-15", paid: false },
  { id: 3, name: "Mutua", date: "2026-03-14", paid: true },
];

test("findBooking returns the matching booking, or undefined when the id is missing", () => {
  assert.equal(findBooking(bookings, 2)?.name, "Achieng");
  assert.equal(findBooking(bookings, 99), undefined);
});

test("hasBookingOn checks if any booking is on a date", () => {
  assert.equal(hasBookingOn(bookings, "2026-03-14"), true);
  assert.equal(hasBookingOn(bookings, "2026-03-16"), false);
});

test("allPaid checks every booking", () => {
  assert.equal(allPaid(bookings), false);
  assert.equal(allPaid(bookings.filter((b) => b.paid)), true);
});
