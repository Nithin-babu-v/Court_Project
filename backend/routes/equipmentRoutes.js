const express = require("express");
const router = express.Router();
const { getAllEquipment, createEquipment } = require("../controllers/equipmentController");

router.get("/", getAllEquipment);
router.post("/", createEquipment);

module.exports = router;
