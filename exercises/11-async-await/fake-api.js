// This file is already done. It pretends to be a server on the internet.
// Each function returns a Promise that resolves a little later, like fetch does.

const services = [
  { id: 1, name: "Braids", priceKsh: 2500 },
  { id: 2, name: "Haircut", priceKsh: 300 },
  { id: 3, name: "Manicure", priceKsh: 800 },
];

export function fakeFetchServices() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(services.map((s) => ({ ...s }))), 50);
  });
}

export function fakeFetchBalance(phone) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ phone, balanceKsh: 1200 }), 50);
  });
}
