const PricingRule = require("../models/PricingRule");

exports.getPricingRules = async (req, res) => {
  try {
    const rules = await PricingRule.find({ enabled: true });
    res.json(rules);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch pricing rules" });
  }
};

exports.createPricingRule = async (req, res) => {
  try {
    const rule = await PricingRule.create(req.body);
    res.json({ message: "Pricing rule created", rule });
  } catch (error) {
    res.status(500).json({ error: "Failed to create pricing rule" });
  }
};
