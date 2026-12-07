import { test } from "node:test";
import assert from "node:assert/strict";
import { formatKsh, bookingMessage } from "./variables.js";

test("formatKsh puts KSh in front of the amount", () => {
  assert.equal(formatKsh(1500), "KSh 1500");
  assert.equal(formatKsh(0), "KSh 0");
});

test("bookingMessage builds the full SMS text", () => {
  assert.equal(
    bookingMessage("Akinyi", "Braids", 2500),
    "Hi Akinyi, your Braids is booked. Total: KSh 2500."
  );
  assert.equal(
    bookingMessage("Otieno", "Haircut", 300),
    "Hi Otieno, your Haircut is booked. Total: KSh 300."
  );
});
