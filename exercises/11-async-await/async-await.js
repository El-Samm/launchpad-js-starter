// Exercise 11: async / await
//
// Data from a server does not arrive at once. fakeFetchServices() returns a
// Promise. Use `await` inside an `async` function to wait for the result.
//
// 1. loadServiceNames()
//    await fakeFetchServices(), then return just the names.
//
// 2. cheapestService()
//    await fakeFetchServices(), then return the name of the cheapest service.
//
// 3. canAfford(phone, serviceName)
//    Wait for BOTH fakeFetchBalance(phone) and fakeFetchServices().
//    Return true if balanceKsh is enough to pay for that service.
//    Bonus: run both at once with Promise.all.

import { fakeFetchServices, fakeFetchBalance } from "./fake-api.js";

export async function loadServiceNames() {
  // your code here
}

export async function cheapestService() {
  // your code here
}

export async function canAfford(phone, serviceName) {
  // your code here
}
