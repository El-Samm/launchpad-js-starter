// This file is already done. fakeFetchBooking fails (rejects) when the id
// does not exist, like a real server answering "not found".

const bookings = [
  { id: 1, name: "Wanjiru", service: "Braids" },
  { id: 2, name: "Kamau", service: "Haircut" },
];

export function fakeFetchBooking(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const booking = bookings.find((b) => b.id === id);
      if (booking) resolve({ ...booking });
      else reject(new Error(`Booking ${id} not found`));
    }, 30);
  });
}
