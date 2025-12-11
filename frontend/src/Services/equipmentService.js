import api from "./api";

// Get all equipment
export const getEquipment = () => {
  return api.get("/equipment");
};

// Admin — update stock
export const updateEquipment = (id, data) => {
  return api.put(`/equipment/${id}`, data);
};
