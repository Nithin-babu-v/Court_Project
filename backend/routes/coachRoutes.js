const express = require("express");
const router = express.Router();
const { getAllCoaches, createCoach } = require("../controllers/coachController");

router.get("/", getAllCoaches);
router.post("/", createCoach);

module.exports = router;
