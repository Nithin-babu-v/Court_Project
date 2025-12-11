import api from "./api";

// Create a booking
export const createBooking = (data) => {
  return api.post("/bookings", data);
};

// Get all bookings
export const getBookings = () => {
  return api.get("/bookings");
};
