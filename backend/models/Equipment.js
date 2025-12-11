const mongoose = require("mongoose");

const EquipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  totalQuantity: { type: Number, required: true },
  pricePerHour: { type: Number, required: true },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("Equipment", EquipmentSchema);
