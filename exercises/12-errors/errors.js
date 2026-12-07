// Exercise 12: errors with throw and try/catch
//
// 1. parsePrice(text)
//    A customer types a price into a form, e.g. "1500".
//    Turn it into a number with Number(text).
//    If the result is not a number (Number.isNaN) or is below 0,
//    throw new Error("Price must be a number of 0 or more").
//    Otherwise return the number.
//
// 2. safeParsePrice(text)
//    Call parsePrice inside try/catch. Never let the error escape.
//    Success -> { ok: true, value: 1500 }
//    Failure -> { ok: false, error: "Price must be a number of 0 or more" }
//
// 3. loadBookingName(id)
//    await fakeFetchBooking(id) and return the booking's name.
//    If it fails, catch the error and return "Unknown booking".

import { fakeFetchBooking } from "./fake-api.js";

export function parsePrice(text) {
  // your code here
}

export function safeParsePrice(text) {
  // your code here
}

export async function loadBookingName(id) {
  // your code here
}
