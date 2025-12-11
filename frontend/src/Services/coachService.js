import api from "./api";

// Get all coaches
export const getCoaches = () => {
  return api.get("/coaches");
};

// Admin — add coach
export const createCoach = (data) => {
  return api.post("/coaches", data);
};
