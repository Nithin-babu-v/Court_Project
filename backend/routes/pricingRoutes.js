const express = require("express");
const router = express.Router();
const { getPricingRules, createPricingRule } = require("../controllers/pricingController");

router.get("/", getPricingRules);
router.post("/", createPricingRule);

module.exports = router;
