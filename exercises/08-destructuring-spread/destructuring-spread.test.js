import { test } from "node:test";
import assert from "node:assert/strict";
import { customerLine, addBooking, setStatus, firstTwo } from "./destructuring-spread.js";

test("customerLine shows name and phone", () => {
  assert.equal(customerLine({ name: "Kamau", phone: "0712345678", town: "Thika" }), "Kamau (0712345678)");
});

test("addBooking returns a new, longer array", () => {
  const bookings = [{ id: 1 }];
  const result = addBooking(bookings, { id: 2 });
  assert.deepEqual(result, [{ id: 1 }, { id: 2 }]);
  assert.equal(bookings.length, 1, "the original array was changed");
});

test("setStatus returns a new object", () => {
  const booking = { id: 1, name: "Njoki", status: "booked" };
  const result = setStatus(booking, "done");
  assert.deepEqual(result, { id: 1, name: "Njoki", status: "done" });
  assert.equal(booking.status, "booked", "the original object was changed");
});

test("firstTwo returns the first two names", () => {
  const services = [{ name: "Braids" }, { name: "Haircut" }, { name: "Pedicure" }];
  assert.deepEqual(firstTwo(services), ["Braids", "Haircut"]);
});
