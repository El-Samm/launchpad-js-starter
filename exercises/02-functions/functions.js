// Exercise 02: functions and arrow functions
//
// The salon has to show prices with VAT (16% in Kenya) and sometimes gives a discount.
//
// 1. addVat(price)  -- write it as a normal function declaration.
//    Return the price plus 16%, rounded to the nearest shilling with Math.round.
//    addVat(1000) -> 1160,  addVat(250) -> 290
//
// 2. applyDiscount(price, percent)  -- write it as an arrow function.
//    Return the price after taking off the percent, rounded with Math.round.
//    applyDiscount(2000, 10) -> 1800
//
// 3. priceAfterDiscountWithVat(price, percent)
//    Use your two functions together: first the discount, then the VAT.
//    priceAfterDiscountWithVat(2000, 10) -> 2088

export function addVat(price) {
  // your code here
}

// Change this into an arrow function: export const applyDiscount = (price, percent) => ...
export function applyDiscount(price, percent) {
  // your code here
}

export function priceAfterDiscountWithVat(price, percent) {
  // your code here
}
