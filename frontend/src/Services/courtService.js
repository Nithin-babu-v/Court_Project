import api from "./api";

// Get all courts
export const getCourts = () => {
  return api.get("/courts");
};

// Admin — create court
export const createCourt = (data) => {
  return api.post("/courts", data);
};
