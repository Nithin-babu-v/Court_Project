const express = require("express");
const router = express.Router();
const { getAllCourts, createCourt } = require("../controllers/courtController");

// GET all courts
router.get("/", getAllCourts);

// POST create court
router.post("/", createCourt);

module.exports = router;
