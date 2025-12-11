const mongoose = require("mongoose");

const PricingRuleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["multiplier", "surcharge", "fixed"], required: true },
  target: { type: String, enum: ["court", "equipment", "coach", "booking"], required: true },
  predicate: {
    kind: { type: String, required: true },
    params: { type: mongoose.Schema.Types.Mixed }
  },
  value: { type: Number, required: true },
  enabled: { type: Boolean, default: true }
});

module.exports = mongoose.model("PricingRule", PricingRuleSchema);
