// Exercise 10: sorting and dates
//
// 1. sortByPrice(services)
//    Return a NEW array, cheapest first. sort() changes the array it is called
//    on, so copy it first: [...services].sort(...)
//    Hint: sort((a, b) => a.priceKsh - b.priceKsh)
//
// 2. sortByDate(bookings)
//    bookings have date: "YYYY-MM-DD". Return a NEW array, earliest first.
//    Turn each date string into a Date with new Date(text) and compare them.
//
// 3. daysUntil(date, today)
//    Both are "YYYY-MM-DD" strings. Return how many whole days from today to date.
//    daysUntil("2026-03-20", "2026-03-14") -> 6
//    One day is 24 * 60 * 60 * 1000 milliseconds. Subtracting two Dates gives milliseconds.

export function sortByPrice(services) {
  // your code here
}

export function sortByDate(bookings) {
  // your code here
}

export function daysUntil(date, today) {
  // your code here
}
