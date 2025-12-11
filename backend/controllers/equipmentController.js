const Equipment = require("../models/Equipment");

exports.getAllEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find({ active: true });
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch equipment" });
  }
};

exports.createEquipment = async (req, res) => {
  try {
    const eq = await Equipment.create(req.body);
    res.json({ message: "Equipment added", eq });
  } catch (error) {
    res.status(500).json({ error: "Failed to add equipment" });
  }
};
