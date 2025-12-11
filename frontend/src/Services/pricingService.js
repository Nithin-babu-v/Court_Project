import api from "./api";

// Calculate price based on rules
export const calculatePrice = (data) => {
  return api.post("/pricing/calculate", data);
};
