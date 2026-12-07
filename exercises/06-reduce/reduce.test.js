import { test } from "node:test";
import assert from "node:assert/strict";
import { totalKsh, countByService } from "./reduce.js";

test("totalKsh adds up all payments", () => {
  const payments = [
    { code: "SBK1X2Y3Z4", from: "Wanjiru", amountKsh: 1500 },
    { code: "SBK5A6B7C8", from: "Kamau", amountKsh: 300 },
    { code: "SBK9D0E1F2", from: "Njoki", amountKsh: 800 },
  ];
  assert.equal(totalKsh(payments), 2600);
});

test("totalKsh of no payments is 0", () => {
  assert.equal(totalKsh([]), 0);
});

test("countByService counts each service", () => {
  const bookings = [
    { name: "Wanjiru", service: "Braids" },
    { name: "Kamau", service: "Haircut" },
    { name: "Njoki", service: "Braids" },
  ];
  assert.deepEqual(countByService(bookings), { Braids: 2, Haircut: 1 });
  assert.deepEqual(countByService([]), {});
});
